-- App Store 1.1.1: +18 modu ve küfürlü içerik kaldırıldı.
-- Sütunlar eski uygulama sürümleri okuduğu için duruyor.
ALTER TABLE "UserSettings" ALTER COLUMN "plus18Mode" SET DEFAULT false;
ALTER TABLE "UserSettings" ALTER COLUMN "profanityLevel" SET DEFAULT 'SAFE';
ALTER TABLE "ThreatTemplate" ALTER COLUMN "profanityLevel" SET DEFAULT 'SAFE';

UPDATE "UserSettings" SET "plus18Mode" = false, "profanityLevel" = 'SAFE';

-- Eski metinlerin yedeği. API okumaz; gerek kalmayınca tablo silinebilir.
-- Kullanıcı hesabını silerse yedeği de silinir.
CREATE TABLE "ThreatEventMessageBackup" (
  "id" text PRIMARY KEY REFERENCES "ThreatEvent"("id") ON DELETE CASCADE,
  "message" text NOT NULL
);
INSERT INTO "ThreatEventMessageBackup" ("id", "message")
SELECT "id", "message" FROM "ThreatEvent";

-- Bekleyen ve geçmiş hatırlatmalarda kalan eski metinler (istatistikte de görünür).
UPDATE "ThreatEvent" e
SET "message" = CASE
  WHEN (SELECT s."locale" FROM "UserSettings" s WHERE s."userId" = e."userId") = 'en'
    THEN 'Time to hydrate. Don’t forget a glass of water.'
  ELSE 'Su içme zamanı geldi. Bir bardak su içmeyi unutma.'
END;

-- Eski sistem şablonları gider; seed temiz olanları yazar.
DELETE FROM "ThreatTemplate" WHERE "isSystem" = true;
-- Kullanıcı şablonları kalır; küfürlü olanları API okurken eler.
UPDATE "ThreatTemplate" SET "profanityLevel" = 'SAFE';

UPDATE "Routine" SET "description" = 'Vakti gelince bir su molası.'
WHERE "description" IN ('Snooze basarsan küfür hoparlöre gider.', 'Snooze basarsan nazik bir uyarı gelir.');
UPDATE "Routine" SET "description" = 'A water break when it’s time.'
WHERE "description" IN ('Hit snooze and swearing hits the speaker.', 'Hit snooze and you get a polite reminder.');
