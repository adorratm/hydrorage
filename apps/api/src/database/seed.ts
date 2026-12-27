import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { createId } from '@paralleldrive/cuid2';
import {
  CHARACTER_LINES,
  DEFAULT_LANDING_CONTENT,
  localizeCharacter,
} from '@hydrorage/shared';
import {
  Character,
  LandingPage,
  ThreatTemplate,
  entities,
} from './entities';
import { ProfanityLevel } from './enums';
import { LANDING_PAGE_ID } from '../landing/landing.service';

type CharSeed = {
  slug: string;
  name: string;
  description: string;
  badge: string;
  maxDb: number;
  dosageLabel: string;
  recordingCount: number;
  unlockStreakDays: number;
};

async function main() {
  const url =
    process.env.DIRECT_URL ||
    process.env.DATABASE_URL ||
    'postgresql://hydrorage:hydrorage@localhost:5434/hydrorage';

  const ds = new DataSource({
    type: 'postgres',
    url,
    entities,
    synchronize: false,
  });
  await ds.initialize();
  const em = ds.manager;

  // Ad ve açıklamalar @hydrorage/shared CHARACTER_META'dan gelir.
  const stats: [slug: string, maxDb: number, recordingCount: number][] = [
    ['ofkeli-mahalle-abisi', 98, 48],
    ['agresif-fitness-kocu', 94, 36],
    ['sinirli-balkan-annesi', 91, 32],
    ['toksik-kurumsal-yonetici', 88, 28],
    ['dracula', 99, 30],
    ['cavus-komutan', 100, 26],
    ['taksi-soforu', 96, 24],
    ['zehirli-ex', 93, 28],
    ['acil-doktor', 90, 22],
    ['gece-bekcisi', 92, 20],
    ['seksi-ses', 86, 18],
    ['gotik-leydi', 90, 18],
    ['japon-ses', 84, 18],
  ];
  const characters: CharSeed[] = stats.map(([slug, maxDb, recordingCount]) => ({
    slug,
    ...localizeCharacter(slug, 'tr'),
    maxDb,
    recordingCount,
    unlockStreakDays: 0,
  }));

  for (const c of characters) {
    const existing = await em.findOne(Character, { where: { slug: c.slug } });
    if (existing) {
      Object.assign(existing, c);
      await em.save(existing);
    } else {
      await em.save(em.create(Character, c));
    }
  }

  await em.delete(ThreatTemplate, { isSystem: true });

  const templates: Partial<ThreatTemplate>[] = [];
  for (const [slug, lines] of Object.entries(CHARACTER_LINES.tr)) {
    const { id: characterId } = await em.findOneByOrFail(Character, { slug });
    for (const text of lines) {
      templates.push({ text, characterId, profanityLevel: ProfanityLevel.SAFE });
    }
  }

  const ordered = interleaveByCharacter(templates);
  const base = Date.now();
  for (let i = 0; i < ordered.length; i++) {
    const t = ordered[i];
    const stamp = new Date(base - i * 1000);
    await em.save(
      em.create(ThreatTemplate, {
        id: createId(),
        ...t,
        isSystem: true,
        isActive: true,
        createdAt: stamp,
        updatedAt: stamp,
      }),
    );
  }

  const landing = await em.findOneBy(LandingPage, { id: LANDING_PAGE_ID });
  if (!landing) {
    await em.save(
      em.create(LandingPage, {
        id: LANDING_PAGE_ID,
        content: DEFAULT_LANDING_CONTENT as unknown as Record<string, unknown>,
      }),
    );
    console.log('Landing page içeriği seed edildi.');
  }

  console.log(
    `HydroRage seed: ${characters.length} karakter, ${templates.length} sistem şablonu.`,
  );
  await ds.destroy();
}

function interleaveByCharacter(items: Partial<ThreatTemplate>[]) {
  const groups = new Map<string, Partial<ThreatTemplate>[]>();
  for (const item of items) {
    const key = item.characterId ?? 'none';
    const list = groups.get(key) ?? [];
    list.push(item);
    groups.set(key, list);
  }
  const buckets = [...groups.values()];
  const max = Math.max(0, ...buckets.map((bucket) => bucket.length));
  const out: Partial<ThreatTemplate>[] = [];
  for (let i = 0; i < max; i++) {
    for (const bucket of buckets) {
      const row = bucket[i];
      if (row) out.push(row);
    }
  }
  return out;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
