-- Kayıtlı landing içeriği eski küfürlü varsayılandı; seed güncel varsayılanı yazar.
DELETE FROM "LandingPage"
WHERE "id" = 'home' AND "content"::text LIKE '%Su içmezsen küfür yersin%';
