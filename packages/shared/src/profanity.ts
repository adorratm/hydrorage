/**
 * Kullanıcının yazdığı metinlerde küfür ve ağır hakaret denetimi (TR + EN).
 * Kelime bazında bakar; "götür", "klasik", "boks", "sıkı" gibi masum
 * kelimeler takılmaz.
 */
const BLOCKED: RegExp[] = [
  // TR
  /^(amk|aq|amq|mk|amına|amina|amını|amcık\p{L}*|amcik\p{L}*)$/u,
  /^(sik|sikik|siktir\p{L}*|siktiğ\p{L}*|siktig\p{L}*|sikti|siktim|sikey\p{L}*|siker\p{L}*|sikiş\p{L}*|sikis|sikim|sikime|sikiyim|sikiyor\p{L}*|siki|sikiği|sikecek\p{L}*)$/u,
  /^(orospu\p{L}*|oruspu\p{L}*|kahpe\p{L}*|kaltak\p{L}*|pezevenk\p{L}*|gavat\p{L}*|yavşak\p{L}*|yavsak\p{L}*)$/u,
  /^(piç|piçi|piçin|piçler|puşt\p{L}*|pust|ibne\p{L}*)$/u,
  /^(göt|götü|götün|götüne|götünü|götünle|götünden|götten|götlek|götveren\p{L}*|gotune|gotunu)$/u,
  /^(bok|boku|boktan|bokum|bokunu|yarrak\p{L}*|yarak|yarağ\p{L}*|taşak\p{L}*|tasak\p{L}*)$/u,
  /^(gerizekalı\p{L}*|gerizekali\p{L}*|salak\p{L}*|aptal\p{L}*|şerefsiz\p{L}*|serefsiz\p{L}*)$/u,
  // EN
  /^(\p{L}*fuck\p{L}*|shit|shits|shitty|bullshit|bitch\p{L}*|asshole\p{L}*|bastard\p{L}*|cunt\p{L}*|dickhead\p{L}*|whore\p{L}*|slut\p{L}*)$/u,
  /^(nigg\p{L}*|fag|fags|faggot\p{L}*|retard|retards|retarded|idiot|idiots|moron|morons)$/u,
];

/** Büyük harfle yazılınca masum karşılığı olanlar: SIK → sık, SIKI → sıkı, SIKTIM → sıktım. */
const AMBIGUOUS = /^(sik|siki|sikti|siktim|sikim)$/u;

function words(lower: string): string[] {
  return lower.split(/[^\p{L}\p{M}]+/u).filter(Boolean);
}

export function containsProfanity(text: string | null | undefined): boolean {
  if (!text) return false;
  const base = text.normalize('NFC');
  const blocked = (word: string) => BLOCKED.some((rule) => rule.test(word));
  // "I" Türkçede ı, İngilizcede i olur; iki okunuşa da bak.
  const tr = words(base.toLocaleLowerCase('tr-TR'));
  const en = words(base.toLowerCase());
  return tr.some(blocked) || en.some((w) => !AMBIGUOUS.test(w) && blocked(w));
}
