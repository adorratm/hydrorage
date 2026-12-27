import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';
import type { AppLocale } from '@hydrorage/shared';
import { containsProfanity, localizeCharacter } from '@hydrorage/shared';
import { Character, ThreatTemplate, UserSettings } from '@/database/entities';
import { ProfanityLevel } from '@/database/enums';
import { t, threatFallback } from '@/common/copy';

@Injectable()
export class TemplatesService {
  constructor(@InjectEntityManager() private readonly em: EntityManager) {}

  private assertClean(text: string | undefined, locale: AppLocale) {
    if (text !== undefined && containsProfanity(text)) {
      throw new BadRequestException(t(locale, 'templates.blocked'));
    }
  }

  async list(userId: string, locale: AppLocale = 'tr') {
    const all = await this.em
      .createQueryBuilder(ThreatTemplate, 't')
      .leftJoinAndSelect('t.character', 'character')
      .where('t.profanityLevel = :safe', { safe: ProfanityLevel.SAFE })
      .andWhere('(t.isSystem = true OR t.userId = :userId)', { userId })
      .orderBy('t.isSystem', 'DESC')
      .addOrderBy('t.createdAt', 'DESC')
      .getMany();

    // Filtre gelmeden önce yazılmış kullanıcı şablonları da elenir.
    const rows = all.filter((row) => !containsProfanity(row.text));
    if (locale !== 'en') return rows;

    const settings = await this.em.findOne(UserSettings, {
      where: { userId },
      relations: { activeCharacter: true },
    });
    const defaultSlug = settings?.activeCharacter?.slug;

    return rows.map((row) => {
      const char = row.character
        ? {
            ...row.character,
            ...localizeCharacter(row.character.slug, locale, {
              name: row.character.name,
              description: row.character.description,
              badge: row.character.badge ?? '',
              dosageLabel: row.character.dosageLabel,
            }),
          }
        : row.character;
      if (!row.isSystem) {
        return char ? { ...row, character: char } : row;
      }
      return {
        ...row,
        text: threatFallback(
          locale,
          row.character?.slug ?? defaultSlug,
          row.id,
        ),
        character: char,
      };
    });
  }

  create(
    userId: string,
    locale: AppLocale,
    data: {
      text: string;
      characterId?: string;
      isActive?: boolean;
    },
  ) {
    this.assertClean(data.text, locale);
    return this.em.save(
      this.em.create(ThreatTemplate, {
        userId,
        text: data.text,
        profanityLevel: ProfanityLevel.SAFE,
        characterId: data.characterId ?? null,
        isActive: data.isActive ?? true,
        isSystem: false,
      }),
    );
  }

  async update(
    userId: string,
    id: string,
    locale: AppLocale,
    data: {
      text?: string;
      profanityLevel?: ProfanityLevel;
      characterId?: string | null;
      isActive?: boolean;
    },
  ) {
    const tpl = await this.em.findOne(ThreatTemplate, {
      where: { id },
      relations: { character: true },
    });
    if (!tpl) throw new NotFoundException();
    if (tpl.isSystem || tpl.userId !== userId) {
      throw new ForbiddenException(
        'Sadece kendi şablonlarını düzenleyebilirsin',
      );
    }
    this.assertClean(data.text, locale);
    Object.assign(tpl, data, { profanityLevel: ProfanityLevel.SAFE });
    return this.em.save(tpl);
  }

  async remove(userId: string, id: string) {
    const tpl = await this.em.findOneBy(ThreatTemplate, { id });
    if (!tpl) throw new NotFoundException();
    if (tpl.isSystem || tpl.userId !== userId) {
      throw new ForbiddenException('Sadece kendi şablonlarını silebilirsin');
    }
    await this.em.remove(tpl);
    return { ok: true };
  }

  async pickForUser(userId: string, locale: AppLocale = 'tr') {
    const settings = await this.em.findOneBy(UserSettings, { userId });
    const characterId = settings?.activeCharacterId ?? undefined;

    let characterSlug: string | null = null;
    if (characterId) {
      const ch = await this.em.findOneBy(Character, { id: characterId });
      characterSlug = ch?.slug ?? null;
    }

    const safePool = async (forCharacter?: string) => {
      const qb = this.em
        .createQueryBuilder(ThreatTemplate, 't')
        .leftJoinAndSelect('t.character', 'character')
        .where('t.isActive = true')
        .andWhere('t.profanityLevel = :safe', { safe: ProfanityLevel.SAFE })
        .andWhere('(t.isSystem = true OR t.userId = :userId)', { userId });
      if (forCharacter) {
        qb.andWhere('(t.characterId = :forCharacter OR t.characterId IS NULL)', {
          forCharacter,
        });
      }
      return (await qb.getMany()).filter((row) => !containsProfanity(row.text));
    };

    let pool = await safePool(characterId);
    if (!pool.length && characterId) pool = await safePool();

    if (!pool.length) {
      return {
        text: threatFallback(locale, characterSlug),
        templateId: null as string | null,
        characterId: characterId ?? null,
        characterSlug,
      };
    }

    const picked = pool[Math.floor(Math.random() * pool.length)];
    picked.playCount += 1;
    await this.em.save(picked);

    const slug = picked.character?.slug ?? characterSlug;
    const text =
      locale === 'en' && picked.isSystem
        ? threatFallback(locale, slug)
        : picked.text;

    return {
      text,
      templateId: picked.id,
      characterId: picked.characterId ?? characterId ?? null,
      characterSlug: slug,
    };
  }

  shortFallback(locale: AppLocale) {
    return t(locale, 'api.threat.shortFallback');
  }
}
