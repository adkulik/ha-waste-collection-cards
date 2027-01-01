/**
 * Waste Collection Cards for Home Assistant
 * https://github.com/adkulik/ha-waste-collection-cards
 *
 * Six dashboard cards that read a waste collection calendar, made for
 * mampfes/hacs_waste_collection_schedule. MIT License.
 */
const CARD_VERSION = "1.7.0";
const DOCS = "https://github.com/adkulik/ha-waste-collection-cards";

/* ------------------------------------------------------------------ texts */

// Dates, day counts and lists come from Intl; only these need translating.
const TEXT = {
  en: { tonight: "Put it out tonight", by: "has to be out by {d}", put: "Put out", out: "It's out", then: "then {d}", none: "No collection on this day", empty: "No upcoming collections", error: "The calendar could not be loaded", retry: "Retry", pick: "Choose a calendar in the card's settings", missing: "Calendar not found: {d}", bins: "Bins", prev: "Previous month", next: "Next month" },
  hu: { tonight: "Tedd ki ma este", by: "legyen kint {d}-ig", put: "Kitettem", out: "Kint van", then: "utána {d}", none: "Ezen a napon nincs szállítás", empty: "Nincs közelgő szállítás", error: "A naptárat nem sikerült betölteni", retry: "Újra", pick: "Válassz naptárat a kártya beállításainál", missing: "Nincs ilyen naptár: {d}", bins: "Kukák", prev: "Előző hónap", next: "Következő hónap" },
  de: { tonight: "Heute Abend rausstellen", by: "bis {d} rausstellen", put: "Rausgestellt", out: "Steht draußen", then: "danach {d}", none: "Keine Abholung an diesem Tag", empty: "Keine anstehenden Abholungen", error: "Der Kalender konnte nicht geladen werden", retry: "Erneut versuchen", pick: "Wähle in den Karteneinstellungen einen Kalender", missing: "Kalender nicht gefunden: {d}", bins: "Tonnen", prev: "Vorheriger Monat", next: "Nächster Monat" },
  fr: { tonight: "À sortir ce soir", by: "à sortir avant {d}", put: "Sorti", out: "C'est dehors", then: "puis {d}", none: "Pas de collecte ce jour-là", empty: "Aucune collecte à venir", error: "Impossible de charger le calendrier", retry: "Réessayer", pick: "Choisissez un calendrier dans les réglages de la carte", missing: "Calendrier introuvable : {d}", bins: "Poubelles", prev: "Mois précédent", next: "Mois suivant" },
  it: { tonight: "Da esporre stasera", by: "da esporre entro le {d}", put: "Esposto", out: "È fuori", then: "poi {d}", none: "Nessuna raccolta in questo giorno", empty: "Nessuna raccolta in arrivo", error: "Impossibile caricare il calendario", retry: "Riprova", pick: "Scegli un calendario nelle impostazioni della scheda", missing: "Calendario non trovato: {d}", bins: "Bidoni", prev: "Mese precedente", next: "Mese successivo" },
  nl: { tonight: "Zet vanavond buiten", by: "buiten zetten vóór {d}", put: "Buitengezet", out: "Staat buiten", then: "daarna {d}", none: "Geen inzameling op deze dag", empty: "Geen komende inzamelingen", error: "De agenda kon niet worden geladen", retry: "Opnieuw", pick: "Kies een agenda in de kaartinstellingen", missing: "Agenda niet gevonden: {d}", bins: "Containers", prev: "Vorige maand", next: "Volgende maand" },
  es: { tonight: "Sácalo esta noche", by: "sácalo antes de las {d}", put: "Ya lo saqué", out: "Está fuera", then: "después {d}", none: "No hay recogida este día", empty: "No hay recogidas próximas", error: "No se pudo cargar el calendario", retry: "Reintentar", pick: "Elige un calendario en los ajustes de la tarjeta", missing: "Calendario no encontrado: {d}", bins: "Cubos", prev: "Mes anterior", next: "Mes siguiente" },
  pl: { tonight: "Wystaw dziś wieczorem", by: "wystaw do {d}", put: "Wystawione", out: "Stoi na zewnątrz", then: "potem {d}", none: "Tego dnia nie ma odbioru", empty: "Brak nadchodzących odbiorów", error: "Nie udało się wczytać kalendarza", retry: "Ponów", pick: "Wybierz kalendarz w ustawieniach karty", missing: "Nie znaleziono kalendarza: {d}", bins: "Pojemniki", prev: "Poprzedni miesiąc", next: "Następny miesiąc" },
  sk: { tonight: "Vylož dnes večer", by: "vylož do {d}", put: "Vyložené", out: "Je vonku", then: "potom {d}", none: "V tento deň nie je odvoz", empty: "Žiadne nadchádzajúce odvozy", error: "Kalendár sa nepodarilo načítať", retry: "Skúsiť znova", pick: "Vyber kalendár v nastaveniach karty", missing: "Kalendár sa nenašiel: {d}", bins: "Nádoby", prev: "Predchádzajúci mesiac", next: "Nasledujúci mesiac" },
  sl: { tonight: "Postavi ven nocoj", by: "postavi ven do {d}", put: "Postavljeno", out: "Je zunaj", then: "nato {d}", none: "Na ta dan ni odvoza", empty: "Ni prihajajočih odvozov", error: "Koledarja ni bilo mogoče naložiti", retry: "Poskusi znova", pick: "Izberi koledar v nastavitvah kartice", missing: "Koledarja ni mogoče najti: {d}", bins: "Zabojniki", prev: "Prejšnji mesec", next: "Naslednji mesec" },
  hr: { tonight: "Iznesi večeras", by: "iznesi do {d}", put: "Izneseno", out: "Vani je", then: "zatim {d}", none: "Tog dana nema odvoza", empty: "Nema nadolazećih odvoza", error: "Kalendar nije moguće učitati", retry: "Pokušaj ponovno", pick: "Odaberi kalendar u postavkama kartice", missing: "Kalendar nije pronađen: {d}", bins: "Kante", prev: "Prethodni mjesec", next: "Sljedeći mjesec" },
  da: { tonight: "Stil den ud i aften", by: "skal stå ude senest kl. {d}", put: "Stillet ud", out: "Står ude", then: "derefter {d}", none: "Ingen afhentning denne dag", empty: "Ingen kommende afhentninger", error: "Kalenderen kunne ikke indlæses", retry: "Prøv igen", pick: "Vælg en kalender i kortets indstillinger", missing: "Kalenderen blev ikke fundet: {d}", bins: "Spande", prev: "Forrige måned", next: "Næste måned" },
  sv: { tonight: "Ställ ut i kväll", by: "ska stå ute senast kl. {d}", put: "Utställd", out: "Står ute", then: "sedan {d}", none: "Ingen hämtning den här dagen", empty: "Inga kommande hämtningar", error: "Kalendern kunde inte läsas in", retry: "Försök igen", pick: "Välj en kalender i kortets inställningar", missing: "Kalendern hittades inte: {d}", bins: "Kärl", prev: "Föregående månad", next: "Nästa månad" },
  nb: { tonight: "Sett den ut i kveld", by: "må stå ute senest kl. {d}", put: "Satt ut", out: "Står ute", then: "deretter {d}", none: "Ingen henting denne dagen", empty: "Ingen kommende hentinger", error: "Kalenderen kunne ikke lastes inn", retry: "Prøv igjen", pick: "Velg en kalender i kortets innstillinger", missing: "Fant ikke kalenderen: {d}", bins: "Dunker", prev: "Forrige måned", next: "Neste måned" },
  fi: { tonight: "Vie ulos tänä iltana", by: "vie ulos viimeistään klo {d}", put: "Viety ulos", out: "On ulkona", then: "sitten {d}", none: "Ei noutoa tänä päivänä", empty: "Ei tulevia noutoja", error: "Kalenteria ei voitu ladata", retry: "Yritä uudelleen", pick: "Valitse kalenteri kortin asetuksissa", missing: "Kalenteria ei löydy: {d}", bins: "Astiat", prev: "Edellinen kuukausi", next: "Seuraava kuukausi" },
};

const EDITOR_TEXT = {
  en: { entity: "Waste collection calendar", entities: "Further calendars (optional)", hidden_types: "Waste types to leave out (optional)", transparent: "Transparent background", put_out_by: "Has to be out by (optional)", scene_theme: "Follows the theme", title: "Title (empty = default)", days: "Days ahead", done_entity: "Date helper for the “Put out” button (optional)", put_out_from: "Remind the day before from", only_when_due: "Show only when bins have to go out", only_when_due_help: "From the reminder on the day before until noon on the collection day. While you edit the dashboard the card is always visible.", show_list: "Show the next date of every waste type", scene: "Picture", weeks: "Weeks shown", scene_auto: "Follows the sun", scene_day: "Always day", scene_night: "Always night", done_help: "It remembers that the bins are out. Without it the button is not shown.", helper_create: "Create the helper", helper_name: "Bins out", helper_failed: "The helper could not be created. Create it under Settings → Devices & services → Helpers → Date and/or time → Date.", types: "Name, icon and color of the waste types", types_help: "Applies to this card only.", types_none: "No collections were found in the calendar.", name: "Name (empty = default)", icon: "Icon", color: "Color", reset: "Restore default" },
  hu: { entity: "Hulladéknaptár", entities: "További naptárak (nem kötelező)", hidden_types: "Kihagyott hulladékfajták (nem kötelező)", transparent: "Átlátszó háttér", put_out_by: "Eddig legyen kint (nem kötelező)", scene_theme: "A témához igazodik", title: "Cím (üresen: alapértelmezett)", days: "Ennyi napra előre", done_entity: "Dátum segéd a „Kitettem” gombhoz (nem kötelező)", put_out_from: "Emlékeztetés előző nap ettől", only_when_due: "Csak akkor látszik, ha teendő van", only_when_due_help: "Az előző napi emlékeztetéstől a szállítás napján délig. Az irányítópult szerkesztésekor mindig látszik.", show_list: "Minden hulladékfajta következő napja", scene: "Kép", weeks: "Megjelenített hetek", scene_auto: "A nap állását követi", scene_day: "Mindig nappal", scene_night: "Mindig éjszaka", done_help: "Ez jegyzi meg, hogy a kukák már kint vannak. Enélkül a gomb nem jelenik meg.", helper_create: "Segéd létrehozása", helper_name: "Kuka kitéve", helper_failed: "A segédet nem sikerült létrehozni. Itt tudod kézzel: Beállítások → Eszközök és szolgáltatások → Segédek → Dátum és/vagy idő → Dátum.", types: "Hulladékfajták neve, ikonja és színe", types_help: "Csak erre a kártyára érvényes.", types_none: "A naptárban nincs szállítás.", name: "Név (üresen: alapértelmezett)", icon: "Ikon", color: "Szín", reset: "Alapértelmezett visszaállítása" },
};

/* ---------------------------------------------------------------- helpers */

const esc = (value) =>
  String(value ?? "").replace(/[&<>"'`]/g, (c) => `&#${c.charCodeAt(0)};`);

const DAY_MS = 86400000;

/** "YYYY-MM-DD" <-> whole day number; never goes through a local time zone. */
export const dayNumber = (key) => Date.parse(`${key}T00:00:00Z`) / DAY_MS;
export const dayKey = (number) => new Date(number * DAY_MS).toISOString().slice(0, 10);

/** The date and hour in `zone` at the moment `now`. */
export function zonedNow(now, zone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit",
    }).formatToParts(now).map((p) => [p.type, p.value]),
  );
  return { key: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

/** Calendar API events -> sorted, unique [{date, type}]. */
export function toPickups(events, zone) {
  const seen = new Set();
  const result = [];
  for (const event of Array.isArray(events) ? events : []) {
    const type = typeof event?.summary === "string" ? event.summary.trim() : "";
    let date = event?.start?.date;
    if (!date && event?.start?.dateTime) {
      const at = new Date(event.start.dateTime);
      if (!Number.isNaN(at.getTime())) date = zonedNow(at, zone).key;
    }
    if (!type || !/^\d{4}-\d{2}-\d{2}$/.test(date || "")) continue;
    const id = `${date}|${type}`;
    if (seen.has(id)) continue;
    seen.add(id);
    result.push({ date, type });
  }
  return result.sort((a, b) => a.date.localeCompare(b.date) || a.type.localeCompare(b.type));
}

/** Pickups grouped by date: [{date, types: []}]. */
export function byDate(pickups) {
  const days = new Map();
  for (const { date, type } of pickups) {
    if (!days.has(date)) days.set(date, { date, types: [] });
    days.get(date).types.push(type);
  }
  return [...days.values()];
}

/** Pickups grouped by type, in the order of their next date. */
export function byType(pickups) {
  const types = new Map();
  for (const { date, type } of pickups) {
    if (!types.has(type)) types.set(type, { type, dates: [] });
    types.get(type).dates.push(date);
  }
  return [...types.values()];
}

/** The collection date the bins have to go out for right now, if any. */
export function dueDate(dates, now, from) {
  if (now.hour < 12 && dates.includes(now.key)) return now.key;
  const tomorrow = dayKey(dayNumber(now.key) + 1);
  return now.hour >= from && dates.includes(tomorrow) ? tomorrow : undefined;
}

const luminance = ([r, g, b]) => {
  const [x, y, z] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * x + 0.7152 * y + 0.0722 * z;
};
export const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const mix = (a, b, share) => a.map((v, i) => Math.round(v + (b[i] - v) * share));
const css = (rgb) => `rgb(${rgb.join(",")})`;
const WHITE = [255, 255, 255];
const BLACK = [0, 0, 0];
const INK = [28, 31, 35];
const FALLBACK = [107, 107, 107];

export function parseHex(value) {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
  if (!match) return null;
  const hex = match[1].length === 3 ? [...match[1]].map((c) => c + c).join("") : match[1];
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/** A fill of the waste colour that stands out from the card, with text that is readable on it. */
export function solid(rgb, dark = false) {
  let bg = rgb;
  for (let i = 0; i < 20 && contrast(bg, dark ? INK : WHITE) < 1.35; i++) bg = mix(bg, dark ? WHITE : BLACK, 0.05);
  if (luminance(bg) > 0.35) return { bg, fg: INK };
  while (contrast(bg, WHITE) < 4.5) bg = mix(bg, BLACK, 0.06);
  return { bg, fg: WHITE };
}

/** The waste colour, moved towards black or white until it shows on the card. */
export function accent(rgb, dark) {
  const ground = dark ? INK : WHITE;
  let color = rgb;
  for (let i = 0; i < 40 && contrast(color, ground) < (dark ? 4.5 : 3); i++) {
    color = mix(color, dark ? WHITE : BLACK, 0.08);
  }
  return color;
}

/** "6:00", "06:00:00", 6 or 360 (how YAML can read 6:00) -> minutes after midnight, else null. */
export function parseTime(value) {
  if (typeof value === "number" && Number.isInteger(value) && value >= 0) return value < 24 ? value * 60 : value < 1440 ? value : null;
  const match = /^([01]?\d|2[0-3]):([0-5]\d)(:\d\d)?$/.exec(String(value ?? "").trim());
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/** "Vegyes hulladék" -> "Vegyes" where there is little room. */
export function shortName(name) {
  const short = name.replace(/\s*hulladék$/i, "").trim();
  return short.length > 2 ? short : name;
}

/* ------------------------------------------------------------------- data */

const cache = new Map();
const CACHE_MS = 5 * 60 * 1000;

/** One request per calendar and range, shared by every card on the dashboard. */
function loadEvents(hass, entity, start, end, version) {
  const key = `${entity}|${start}|${end}|${version}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.promise;
  for (const [k, v] of cache) if (Date.now() - v.at >= CACHE_MS) cache.delete(k);
  const query = `start=${encodeURIComponent(`${start}T00:00:00`)}&end=${encodeURIComponent(`${end}T00:00:00`)}`;
  const promise = hass.callApi("GET", `calendars/${entity}?${query}`);
  cache.set(key, { at: Date.now(), promise });
  promise.catch(() => cache.delete(key));
  return promise;
}

/* ------------------------------------------------------------------ shared */

const STYLE = `
  :host { display: block; }
  :host([hidden]) { display: none; }
  ha-card { height: 100%; box-sizing: border-box; overflow: hidden; container: card / inline-size; color: var(--primary-text-color); }
  ha-card.clear { background: none !important; border-color: transparent !important; box-shadow: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
  .pad { padding: 16px; }
  .muted { color: var(--secondary-text-color); }
  .title { font-size: 20px; line-height: 28px; font-weight: 500; }
  button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; text-align: inherit; }
  button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .action { min-height: 44px; padding: 0 16px; border-radius: 22px; font-size: 15px; font-weight: 500; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; background: var(--primary-color); color: var(--text-primary-color, #fff); --mdc-icon-size: 20px; }
  .action.done { background: none; color: inherit; box-shadow: inset 0 0 0 1px var(--divider-color); }
  .message { padding: 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; }
  .bin { position: relative; container-type: inline-size; }
  .bin svg { display: block; width: 100%; }
  .bin ha-icon { position: absolute; left: 50%; top: 58.4%; transform: translate(-50%, -50%); --mdc-icon-size: 29cqw; display: flex; }
  .gap { padding: 0 16px 12px; font-size: 14px; line-height: 20px; overflow-wrap: anywhere; }
  .rows { display: flex; flex-direction: column; }
  .row { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-top: 1px solid var(--divider-color); font-size: 15px; line-height: 24px; }
  .row .name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .row .date { font-size: 14px; }
  .row .count { min-width: 52px; text-align: right; font-size: 14px; font-weight: 500; }
  @container card (max-width: 300px) { .row .date { display: none; } }
`;

const define = (tag, cls) => {
  if (!customElements.get(tag)) customElements.define(tag, cls);
};

/** The look of a bin: 120 x 178 units, `level` 0..1, open on the collection day. */
function binSvg(color, level, open) {
  const body = "M16 34h88l-9 104a10 10 0 0 1-10 9H35a10 10 0 0 1-10-9z";
  const c = css(color);
  const y = Math.round(34 + 113 * (1 - level));
  const fill = open || level >= 1
    ? `<path d="${body}" fill="${c}"/>`
    : `<path d="${body}" fill="var(--wcc-ground, var(--card-background-color, #fff))"/><path d="${body}" fill="${c}" opacity=".24"/><clipPath id="b"><path d="${body}"/></clipPath><path d="M0 ${y}q15-6 30 0t30 0 30 0 30 0V150H0z" fill="${c}" clip-path="url(#b)"/>`;
  const bag = open ? '<path d="M34 36q-3-20 14-20 6-9 14 0 5-7 13-1 13 1 11 21z" fill="#3b4147"/><path d="M55 15l5-7 6 7z" fill="#3b4147"/>' : "";
  return `<svg viewBox="0 -16 120 178" aria-hidden="true"><g fill="#3a4148"><circle cx="38" cy="148" r="9"/><circle cx="82" cy="148" r="9"/></g>${bag}${fill}<circle cx="60" cy="88" r="23" fill="#fff"/><g fill="${c}"${open ? ' transform="rotate(-16 10 32)"' : ""}><path d="M8 32l3-11a7 7 0 0 1 7-5h84a7 7 0 0 1 7 5l3 11z"/><path d="M46 16v-6h28v6z"/></g></svg>`;
}

/** The names of the waste types in the calendars of the integration, for the editor. */
const knownTypes = (hass) =>
  [...new Set(Object.values(hass?.states || {}).flatMap((state) => Object.keys(state?.attributes?.waste_types || {})))].sort((a, b) => a.localeCompare(b));

const isObject = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const calendarsOf = (config) => [...new Set([config.entity, ...[].concat(config.entities ?? [])].filter(Boolean))];
const editorText = (hass) => EDITOR_TEXT[String(hass?.locale?.language || hass?.language || "en").split("-")[0]] || EDITOR_TEXT.en;
const zoneOf = (hass) => {
  const own = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return hass.locale?.time_zone === "local" ? own : hass.config?.time_zone || own;
};

/** Name, icon and color of a waste type: the card's own, else the calendar's. */
export function lookOf(hass, calendars, type, own) {
  const shared = calendars.map((id) => hass.states?.[id]?.attributes?.waste_types?.[type]).find(Boolean) || {};
  const icon = [own?.icon, shared.icon].find((i) => /^[\w-]+:[\w-]+$/.test(i || "")) || "mdi:trash-can";
  return { name: String(own?.name || type), icon, rgb: parseHex(own?.color) || parseHex(shared.color) || FALLBACK };
}

/** The config with one waste type changed; what equals the calendar's own look is not stored. */
export function withType(config, type, value, look) {
  const types = isObject(config.types) ? { ...config.types } : {};
  const own = isObject(types[type]) ? { ...types[type] } : {};
  const put = (key, wanted) => {
    if (wanted) own[key] = wanted;
    else delete own[key];
  };
  const color = Array.isArray(value.color) ? toHex(value.color) : "";
  put("name", value.name?.trim() && value.name !== type ? value.name : "");
  put("icon", value.icon !== look.icon ? value.icon : "");
  put("color", color !== toHex(look.rgb) ? color : "");
  if (Object.keys(own).length) types[type] = own;
  else delete types[type];
  const { types: _, ...rest } = config;
  return Object.keys(types).length ? { ...rest, types } : rest;
}

/** Home Assistant loads its form element with the editor of one of its own cards. */
async function loadForm() {
  if (customElements.get("ha-form")) return;
  const helpers = await window.loadCardHelpers();
  const card = await helpers.createCardElement({ type: "entities", entities: [] });
  await card.constructor.getConfigElement();
  await customElements.whenDefined("ha-form");
}

/* ------------------------------------------------------------------ editor */

const EDITOR_STYLE = `
  :host { display: block; }
  h3 { font-size: 16px; font-weight: 500; line-height: 24px; margin: 24px 0 0; }
  p { margin: 0 0 8px; color: var(--secondary-text-color); font-size: 14px; line-height: 20px; }
  details { border: 1px solid var(--divider-color); border-radius: 12px; margin-top: 8px; }
  summary { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 12px; cursor: pointer; list-style: none; border-radius: 12px; }
  summary::-webkit-details-marker { display: none; }
  summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  summary span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  summary .look { --mdc-icon-size: 20px; flex: none; width: 32px; height: 32px; border-radius: 16px; display: flex; align-items: center; justify-content: center; }
  summary .arrow { color: var(--secondary-text-color); }
  details[open] .arrow { transform: rotate(180deg); }
  details > div { padding: 4px 12px 12px; }
  button { font: inherit; font-size: 14px; font-weight: 500; min-height: 44px; padding: 0 12px; margin-top: 4px; border: 0; border-radius: 22px; background: none; color: var(--primary-color); cursor: pointer; }
  button:disabled { opacity: .5; cursor: default; }
  .helper { margin-bottom: 16px; }
  .helper button { margin: 0; border: 1px solid var(--divider-color); }
  .helper p { margin: 8px 0 0; color: var(--error-color); }
  .helper p:empty { display: none; }
  button:focus-visible { outline: 2px solid var(--primary-color); }
  [hidden] { display: none !important; }
`;

/** The entity id of the date helper called `name`. It is created once: all cards can share it. */
export async function dateHelper(hass, name) {
  const all = await hass.callWS({ type: "input_datetime/list" });
  let helper = all.find((item) => item.name === name && item.has_date);
  const created = !helper;
  if (created) helper = await hass.callWS({ type: "input_datetime/create", name, icon: "mdi:trash-can-outline", has_date: true, has_time: false });
  for (let i = 0; i < 20; i++) {
    const entities = await hass.callWS({ type: "config/entity_registry/list" });
    const id = entities.find((entity) => entity.platform === "input_datetime" && entity.unique_id === helper.id)?.entity_id;
    if (id) {
      // A new helper holds the current day, which would read as "out" on a collection day.
      if (created) await hass.callService("input_datetime", "set_datetime", { entity_id: id, date: "1970-01-01" });
      return id;
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`no entity for the helper ${helper.id}`);
}

/** The settings of a card, and below them the look of every waste type in its calendars. */
class WasteCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._rows = new Map();
    this._found = {};
  }

  setConfig(config) {
    this._config = config;
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  connectedCallback() {
    this._update();
  }

  _update() {
    if (!this._hass || !this._config || !this.cardClass) return;
    if (!this._form) this._build();
    const hass = this._hass;
    const calendars = calendarsOf(this._config);
    this._load(calendars.filter((id) => hass.states?.[id]));
    const ofCalendars = new Set(calendars.flatMap((id) => [...Object.keys(hass.states?.[id]?.attributes?.waste_types || {}), ...(this._found[id] || [])]));
    const own = isObject(this._config.types) ? this._config.types : {};
    const hidden = new Set([].concat(this._config.hidden_types ?? []).map((type) => String(type).trim()));
    const types = [...new Set([...ofCalendars, ...Object.keys(own)])].filter((type) => !hidden.has(type)).sort((a, b) => a.localeCompare(b));

    const known = ofCalendars.size ? [...ofCalendars].sort((a, b) => a.localeCompare(b)) : undefined;
    const key = `${known}|${hass.locale?.language || hass.language}`;
    if (key !== this._schemaKey) {
      this._schemaKey = key;
      const { schema, computeLabel, computeHelper } = this.cardClass.getConfigForm(hass, known);
      // The button for the date helper stands right below its field.
      const cut = schema.findIndex((field) => field.name === "done_entity") + 1 || schema.length;
      Object.assign(this._form, { schema: schema.slice(0, cut), computeLabel, computeHelper });
      Object.assign(this._more, { schema: schema.slice(cut), computeLabel, computeHelper });
      this._more.hidden = cut === schema.length;
      this._asksHelper = cut < schema.length;
    }
    for (const form of [this._form, this._more]) {
      form.hass = hass;
      form.data = this._config;
    }
    this._helper.hidden = !this._asksHelper || Boolean(this._config.done_entity) || !hass.user?.is_admin;

    const order = types.join("\n");
    if (order !== this._order) {
      this._order = order;
      for (const [type, row] of this._rows) {
        if (types.includes(type)) continue;
        row.box.remove();
        this._rows.delete(type);
      }
      types.forEach((type, i) => {
        if (!this._rows.has(type)) this._rows.set(type, this._row(type));
        const { box } = this._rows.get(type);
        if (this._list.children[i] !== box) this._list.insertBefore(box, this._list.children[i] || null);
      });
    }
    this._none.hidden = Boolean(types.length) || !calendars.some((id) => this._found[id]);
    this._section.hidden = !types.length && this._none.hidden;
    for (const [type, row] of this._rows) {
      const mine = isObject(own[type]) ? own[type] : undefined;
      const look = lookOf(hass, calendars, type, mine);
      const fill = solid(look.rgb, Boolean(hass.themes?.darkMode));
      row.icon.setAttribute("icon", look.icon);
      row.icon.icon = look.icon;
      row.look.style.background = css(fill.bg);
      row.look.style.color = css(fill.fg);
      row.name.textContent = look.name === type ? type : `${look.name} (${type})`;
      row.reset.hidden = !own[type];
      row.form.hass = hass;
      row.form.data = { name: mine?.name ? String(mine.name) : "", icon: look.icon, color: look.rgb };
    }
  }

  _build() {
    const text = editorText(this._hass);
    this.shadowRoot.innerHTML = `<style>${EDITOR_STYLE}</style><ha-form></ha-form><div class="helper" hidden><button type="button">${esc(text.helper_create)}</button><p role="alert"></p></div><ha-form class="more"></ha-form><section hidden><h3>${esc(text.types)}</h3><p>${esc(text.types_help)}</p><p class="none" hidden>${esc(text.types_none)}</p><div class="list"></div></section>`;
    const find = (selector) => this.shadowRoot.querySelector(selector);
    this._form = find("ha-form");
    this._more = find(".more");
    this._helper = find(".helper");
    this._section = find("section");
    this._none = find(".none");
    this._list = find(".list");
    for (const form of [this._form, this._more]) {
      form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        this._change(ev.detail.value);
      });
    }
    const button = find(".helper button");
    button.addEventListener("click", async () => {
      const problem = find(".helper p");
      button.disabled = true;
      problem.textContent = "";
      try {
        const id = await dateHelper(this._hass, text.helper_name);
        this._change({ ...this._config, done_entity: id });
      } catch (err) {
        console.warn("ha-waste-collection-cards:", err);
        problem.textContent = text.helper_failed;
      }
      button.disabled = false;
    });
  }

  _row(type) {
    const text = editorText(this._hass);
    const box = document.createElement("details");
    box.innerHTML = `<summary><div class="look"><ha-icon aria-hidden="true"></ha-icon></div><span></span><ha-icon class="arrow" icon="mdi:chevron-down" aria-hidden="true"></ha-icon></summary><div><ha-form></ha-form><button type="button">${esc(text.reset)}</button></div>`;
    const row = { box, look: box.querySelector(".look"), icon: box.querySelector(".look ha-icon"), name: box.querySelector("span"), form: box.querySelector("ha-form"), reset: box.querySelector("button") };
    row.form.schema = [
      { name: "color", selector: { color_rgb: {} } },
      { name: "icon", selector: { icon: {} } },
      { name: "name", selector: { text: {} } },
    ];
    row.form.computeLabel = (field) => text[field.name];
    row.form.addEventListener("value-changed", (ev) => {
      ev.stopPropagation();
      this._change(withType(this._config, type, ev.detail.value, lookOf(this._hass, calendarsOf(this._config), type)));
    });
    row.reset.addEventListener("click", () => {
      this._change(withType(this._config, type, {}, lookOf(this._hass, calendarsOf(this._config), type)));
      box.querySelector("summary").focus();
    });
    return row;
  }

  _change(config) {
    this._config = config;
    this._update();
    this.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config } }));
  }

  /** Calendars of other integrations do not name their waste types: read them from the next year. */
  _load(calendars) {
    const hass = this._hass;
    const today = zonedNow(new Date(), zoneOf(hass)).key;
    for (const id of calendars) {
      if (this._found[id] !== undefined) continue;
      this._found[id] = null;
      loadEvents(hass, id, today, dayKey(dayNumber(today) + 366), hass.states[id].last_updated).then(
        (events) => {
          this._found[id] = [...new Set(toPickups(events, zoneOf(hass)).map((p) => p.type))];
          this._update();
        },
        (err) => console.warn("ha-waste-collection-cards:", err),
      );
    }
  }
}

class WasteCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._pickups = null;
    this._error = false;
    this._token = 0;
    this.shadowRoot.addEventListener("click", (ev) => {
      const target = ev.target.closest?.("[data-act]");
      if (target) this._act(target.dataset.act, target.dataset.arg);
    });
  }

  static async getConfigElement() {
    await loadForm();
    const editor = document.createElement("waste-collection-cards-editor");
    editor.cardClass = this;
    return editor;
  }

  /** The fields of the editor; `types` are the waste types to choose from. */
  static getConfigForm(hass = document.querySelector("home-assistant")?.hass, types = knownTypes(hass)) {
    const text = editorText(hass);
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: { filter: [{ domain: "calendar", integration: "waste_collection_schedule" }, { domain: "calendar" }] } } },
        { name: "entities", selector: { entity: { multiple: true, filter: [{ domain: "calendar" }] } } },
        ...this.formFields(text),
        { name: "hidden_types", selector: { select: { multiple: true, custom_value: true, mode: "dropdown", options: types } } },
        { name: "transparent", default: false, selector: { boolean: {} } },
      ],
      computeLabel: (field) => text[field.name] || field.name,
      computeHelper: (field) => ({ done_entity: text.done_help, only_when_due: text.only_when_due_help })[field.name],
    };
  }

  static formFields() {
    return [];
  }

  static getStubConfig(hass) {
    const calendars = Object.keys(hass?.states || {}).filter((id) => id.startsWith("calendar."));
    const own = calendars.filter((id) => hass.states[id].attributes.waste_types);
    return { entity: own[0] || calendars[0] || "" };
  }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid configuration");
    const calendars = calendarsOf(config);
    if (calendars.some((id) => !/^calendar\.\w+$/.test(id))) throw new Error("`entity` and `entities` must be calendars");
    if (config.put_out_by && parseTime(config.put_out_by) === null) throw new Error("`put_out_by` must be a time such as \"6:00\"");
    if (config.done_entity && !/^input_datetime\.\w+$/.test(config.done_entity)) throw new Error("`done_entity` must be a date helper (input_datetime)");
    if (config.types && (typeof config.types !== "object" || Array.isArray(config.types))) throw new Error("`types` must map waste types to a name, icon or color");
    const number = (value, fallback, min, max) => {
      const n = Number(value ?? fallback);
      return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback;
    };
    this._config = {
      ...config,
      calendars,
      hidden: new Set([].concat(config.hidden_types ?? []).map((type) => String(type).trim())),
      days: number(config.days, 120, 1, 366),
      weeks: number(config.weeks, 4, 2, 8),
      put_out_from: number(config.put_out_from, 12, 0, 23),
    };
    this._pickups = null;
    this._events = {};
    this._loaded = undefined;
    this._error = false;
    this._updateHidden();
    this._update();
  }

  /** Home Assistant sets this while the dashboard is edited. */
  set preview(preview) {
    this._preview = Boolean(preview);
    if (this._config) this._updateHidden();
  }

  get preview() {
    return Boolean(this._preview);
  }

  /** Keeps a card that hid itself on the page, so that it can come back. */
  get connectedWhileHidden() {
    return this._config?.only_when_due === true;
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  connectedCallback() {
    this._timer = setInterval(() => this._update(), 60000);
    this._update();
  }

  disconnectedCallback() {
    clearInterval(this._timer);
  }

  getCardSize() {
    return 5;
  }

  /* ---- state */

  get _lang() {
    return this._hass?.locale?.language || this._hass?.language || "en";
  }

  _t(key, d) {
    const lang = this._lang.toLowerCase();
    const table = TEXT[lang.split("-")[0]] || (/^(no|nn)\b/.test(lang) ? TEXT.nb : TEXT.en);
    return table[key].replace("{d}", d ?? "");
  }

  get _zone() {
    return zoneOf(this._hass);
  }

  /** Called for every state change in Home Assistant: must stay cheap. */
  _update() {
    if (!this._hass || !this._config || !this.isConnected) return;
    const hass = this._hass;
    this._now = zonedNow(new Date(), this._zone);
    const states = this._config.calendars.map((id) => hass.states?.[id]);
    const found = this._config.calendars.filter((id, i) => states[i]);
    const wanted = found.length && `${found.map((id) => `${id}@${hass.states[id].last_updated}`)}|${this._now.key}|${this._range()}|${Math.floor(Date.now() / 1800000)}`;
    const again = this._error && !this._loading && Date.now() - this._failedAt >= 55000;
    if (wanted && (wanted !== this._loaded || again)) {
      this._loaded = wanted;
      this._load(found);
    }
    const seen = [...states, hass.states?.[this._config.done_entity], hass.states?.["sun.sun"]?.state, this._lang, hass.themes?.darkMode, this._now.key, this._now.hour];
    if (!this._seen || seen.some((value, i) => value !== this._seen[i])) {
      this._seen = seen;
      this._render();
    }
  }

  /** The days to load, as "first|end" (end excluded). */
  _range() {
    return `${this._now.key}|${dayKey(dayNumber(this._now.key) + this._config.days + 1)}`;
  }

  async _load(calendars) {
    const token = ++this._token;
    this._loading = true;
    const [start, end] = this._range().split("|");
    const { states } = this._hass;
    const results = await Promise.allSettled(calendars.map((id) => loadEvents(this._hass, id, start, end, states[id].last_updated)));
    if (token !== this._token) return;
    this._error = false;
    results.forEach((result, i) => {
      if (result.status === "fulfilled") {
        this._events[calendars[i]] = result.value;
        return;
      }
      console.warn("ha-waste-collection-cards:", result.reason);
      this._error = true;
      // The next minute's update tries again; until then the last known events stay.
      this._failedAt = Date.now();
    });
    const known = this._config.calendars.filter((id) => this._events[id]);
    if (known.length) this._pickups = toPickups(known.flatMap((id) => this._events[id] || []), this._zone).filter((p) => !this._config.hidden.has(p.type));
    this._loading = false;
    this._render();
  }

  /** Collections from today on. */
  get _upcoming() {
    return (this._pickups || []).filter((p) => p.date >= this._now.key);
  }

  /**
   * The collection to put first, and what to do about it now. Today's until noon;
   * from `put_out_from` tomorrow's, also when there was one today.
   */
  _lead() {
    const groups = byDate(this._upcoming);
    const due = dueDate(groups.map((g) => g.date), this._now, this._config.put_out_from);
    const next = groups.find((g) => g.date === due) || groups[0];
    if (!due) return { next, duty: null };
    const helper = this._hass.states?.[this._config.done_entity];
    const usable = Boolean(helper?.attributes?.has_date) && helper.state !== "unavailable";
    return { next, duty: { date: due, evening: due !== this._now.key, button: usable, done: usable && helper.state.slice(0, 10) === due } };
  }

  /** With `only_when_due`: whether there is something to do, or something wrong to tell. */
  _needed() {
    if (!this._hass || !this._now) return false;
    const { calendars } = this._config;
    if (!calendars.some((id) => this._hass.states?.[id])) return true;
    if (!this._pickups) return this._error;
    return Boolean(this._lead().duty || this._gaps());
  }

  _updateHidden() {
    const hide = this._config.only_when_due === true && !this._preview && !this._needed();
    if (this.hidden === hide) return;
    this.hidden = hide;
    this.dispatchEvent(new CustomEvent("card-visibility-changed", { bubbles: true, composed: true, detail: { value: !hide } }));
  }

  _act(act, arg) {
    if (act === "retry") {
      this._loaded = undefined;
      this._error = false;
      this._render();
      this._update();
    } else if (act === "more") {
      this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: arg || this._config.calendars[0] } }));
    } else if (act === "out") {
      this._setOut(arg);
    }
  }

  /** The helper holds the collection date the bins are out for, so it never needs a reset. */
  async _setOut(date) {
    const id = this._config.done_entity;
    const helper = this._hass.states?.[id];
    if (!helper) return;
    const value = helper.state.slice(0, 10) === date ? "1970-01-01" : date;
    const data = helper.attributes.has_time ? { datetime: `${value} 00:00:00` } : { date: value };
    try {
      await this._hass.callService("input_datetime", "set_datetime", { entity_id: id, ...data });
    } catch (err) {
      console.warn("ha-waste-collection-cards:", err);
    }
  }

  /* ---- formatting */

  _until(date) {
    return dayNumber(date) - dayNumber(this._now.key);
  }

  _date(date, options) {
    return new Intl.DateTimeFormat(this._lang, { timeZone: "UTC", ...options }).format(new Date(`${date}T00:00:00Z`));
  }

  _short(date) {
    return this._date(date, { month: "short", day: "numeric" });
  }

  _long(date) {
    return this._date(date, { month: "long", day: "numeric", weekday: "long" });
  }

  /** "has to be out by 6:00" while that is still ahead, else "". */
  _by(date) {
    const minutes = parseTime(this._config.put_out_by);
    if (minutes === null || this._until(date) < 1) return "";
    const format = this._hass.locale?.time_format;
    const time = new Intl.DateTimeFormat(this._lang, {
      timeZone: "UTC", hour: "numeric", minute: "2-digit", ...(format === "12" ? { hour12: true } : format === "24" ? { hourCycle: "h23" } : {}),
    }).format(new Date(minutes * 60000));
    return this._t("by", time);
  }

  _relative(date) {
    const text = new Intl.RelativeTimeFormat(this._lang, { numeric: "auto" }).format(this._until(date), "day");
    return text.charAt(0).toLocaleUpperCase(this._lang) + text.slice(1);
  }

  /** "Today", "Tomorrow", else "7 days". */
  _count(date) {
    const days = this._until(date);
    return days <= 1 ? this._relative(date) : new Intl.NumberFormat(this._lang, { style: "unit", unit: "day", unitDisplay: "long" }).format(days);
  }

  _style(type) {
    const { name, icon, rgb } = lookOf(this._hass, this._config.calendars, type, this._config.types?.[type]);
    const dark = Boolean(this._hass.themes?.darkMode);
    return { name, icon, rgb, solid: solid(rgb, dark), accent: accent(rgb, dark) };
  }

  /** The calendar a type comes from. */
  _calendarOf(type) {
    const has = (id) => (Array.isArray(this._events[id]) ? this._events[id] : []).some((event) => String(event?.summary ?? "").trim() === type);
    return this._config.calendars.find(has) || this._config.calendars[0];
  }

  _names(types, short = false) {
    const names = types.map((type) => this._style(type).name).map((n) => (short ? shortName(n) : n));
    const lower = this._lang.startsWith("hu") ? names.map((n, i) => (i && /^\p{Lu}\p{Ll}+( \p{Ll}|$)/u.test(n) ? n.charAt(0).toLocaleLowerCase("hu") + n.slice(1) : n)) : names;
    return new Intl.ListFormat(this._lang, { type: "conjunction" }).format(lower);
  }

  /* ---- building blocks */

  _icon(type, size = 24) {
    const style = this._style(type);
    return `<ha-icon icon="${style.icon}" style="color:${css(style.accent)};--mdc-icon-size:${size}px" aria-hidden="true"></ha-icon>`;
  }

  _bin(type, level, open) {
    const style = this._style(type);
    const color = style.solid.bg;
    return `<div class="bin">${binSvg(color, level, open)}<ha-icon icon="${style.icon}" style="color:${css(accent(style.rgb, false))}" aria-hidden="true"></ha-icon></div>`;
  }

  _button(duty) {
    if (!duty?.button) return "";
    return `<button class="action${duty.done ? " done" : ""}" data-act="out" data-arg="${duty.date}" aria-pressed="${duty.done}">${duty.done ? '<ha-icon icon="mdi:check" aria-hidden="true"></ha-icon>' : ""}${esc(this._t(duty.done ? "out" : "put"))}</button>`;
  }

  _heading(fallback) {
    const title = this._config.title || fallback;
    return title ? `<div class="title">${esc(title)}</div>` : "";
  }

  _retry() {
    return `<button class="action" data-act="retry">${esc(this._t("retry"))}</button>`;
  }

  /** The text to show instead of the card's content, or null. */
  _message() {
    const { calendars } = this._config;
    if (!calendars.length) return this._t("pick");
    if (!calendars.some((id) => this._hass.states?.[id])) return this._t("missing", calendars[0]);
    if (this._pickups) return this._upcoming.length || this.constructor.showsEmpty ? null : this._t("empty");
    return this._error ? this._t("error") : "";
  }

  /** With several calendars: which of them the card knows nothing about. */
  _gaps() {
    if (!this._pickups || this._loading) return "";
    const { calendars } = this._config;
    const lines = calendars.filter((id) => !this._events[id]).map((id) =>
      this._hass.states?.[id] ? `${this._t("error")}: ${id}` : this._t("missing", id));
    return lines.map((line) => `<div class="gap muted">${esc(line)}</div>`).join("");
  }

  _render() {
    if (!this._hass || !this._config || !this._now) return;
    this._updateHidden();
    const message = this._message();
    const retry = this._error && !this._pickups ? this._retry() : "";
    const content = message === null ? this.content() : `<div class="message"><span>${esc(message)}</span>${retry}</div>`;
    const gaps = this._gaps();
    const active = this.shadowRoot.activeElement;
    const { act, arg } = active?.dataset || {};
    this.shadowRoot.innerHTML = `<style>${STYLE}${this.constructor.css || ""}</style><ha-card${this._config.transparent === true ? ' class="clear"' : ""}>${content}${gaps}</ha-card>`;
    if (act) [...this.shadowRoot.querySelectorAll("[data-act]")].find((el) => el.dataset.act === act && el.dataset.arg === arg)?.focus();
  }
}

const TITLE_FIELD = { name: "title", selector: { text: {} } };
const DAYS_FIELD = { name: "days", default: 120, selector: { number: { min: 7, max: 366, mode: "box" } } };
const DUTY_FIELDS = [
  { name: "done_entity", selector: { entity: { domain: "input_datetime" } } },
  { name: "put_out_from", default: 12, selector: { number: { min: 0, max: 23, mode: "box", unit_of_measurement: "h" } } },
  { name: "put_out_by", selector: { time: { no_second: true } } },
  { name: "only_when_due", default: false, selector: { boolean: {} } },
];

/* ------------------------------------------------------------ 1. street */

class WasteStreetCard extends WasteCard {
  static scenes = ["auto", "day", "night"];

  static formFields(text) {
    const option = (value) => ({ value, label: text[`scene_${value}`] });
    return [
      { name: "scene", default: this.scenes[0], selector: { select: { mode: "dropdown", options: this.scenes.map(option) } } },
      { name: "show_list", default: true, selector: { boolean: {} } },
      ...DUTY_FIELDS,
      DAYS_FIELD,
    ];
  }

  getCardSize() {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  static css = `
    .scene { position: relative; container-type: inline-size; }
    .scene > svg { display: block; width: 100%; }
    .scene .bin { position: absolute; }
    .top { padding: 16px 16px 12px; }
    .lead { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; min-height: 44px; }
    .when { font-size: 36px; line-height: 40px; font-weight: 700; overflow-wrap: anywhere; }
    .what { font-size: 18px; line-height: 24px; font-weight: 500; margin: 4px 0; }
    .pill { background: #ffd27a; color: #2b1f00; font-size: 14px; line-height: 20px; font-weight: 500; border-radius: 16px; padding: 6px 12px; }
    .rows { padding: 0 16px 8px; }
    @media (prefers-reduced-motion: no-preference) { .beacon { animation: beacon 1.2s ease-in-out infinite; } }
    @keyframes beacon { 50% { opacity: .35; } }
  `;

  _night() {
    if (this._config.scene === "day" || this._config.scene === "night") return this._config.scene === "night";
    const sun = this._config.scene !== "theme" && this._hass.states?.["sun.sun"]?.state;
    return sun ? sun === "below_horizon" : Boolean(this._hass.themes?.darkMode);
  }

  content() {
    const { next, duty } = this._lead();
    const days = this._until(next.date);
    const rest = byType(this._upcoming.filter((p) => p.date > next.date));
    const pill = duty?.evening && !duty.done ? `<span class="pill">${esc(this._t("tonight"))}</span>` : "";
    const rows = this._config.show_list === false ? "" : rest.map(({ type, dates }) =>
      `<div class="row">${this._icon(type)}<span class="name">${esc(this._style(type).name)}</span><span class="date muted">${esc(this._short(dates[0]))}</span><span class="count">${esc(this._count(dates[0]))}</span></div>`).join("");
    return `${this._scene(next.types, days, Boolean(duty))}
      <div class="top"><div class="lead"><div class="when">${esc(this._relative(next.date))}</div>${duty?.button ? this._button(duty) : pill}</div><div class="what">${esc(this._names(next.types))}</div><div class="muted">${esc([this._long(next.date), this._by(next.date)].filter(Boolean).join(" · "))}</div></div>
      ${rows ? `<div class="rows">${rows}</div>` : ""}`;
  }

  /** The truck comes on the collection day; the evening before the bins stand on the pavement, else by the house. */
  _scene(types, days, due) {
    const night = this._night();
    const truck = days === 0;
    const out = truck || due;
    const c = night
      ? { sky: "#152233", h1: "#1d3338", h2: "#23403f", wall: "#4b4a52", roof: "#5d3430", win: "#ffd27a", door: "#33272a", tree: "#1f4a3c", trunk: "#2b221f", road: "#2c343c", line: ".28", walk: "#4a525a", kerb: "#626b74", box: "#aeb8c0", edge: "#8b969f", cab: "#24704f", glass: "#6f8ea0" }
      : { sky: "#d6eaf5", h1: "#b9d3c0", h2: "#9fc2a8", wall: "#fff6e8", roof: "#b8573f", win: "#8fc1dc", door: "#6d4c3d", tree: "#3f7d58", trunk: "#6d4c3d", road: "#7b858e", line: ".7", walk: "#d9dcdf", kerb: "#bfc4c8", box: "#f7f9fa", edge: "#d5dbdf", cab: "#2e8b63", glass: "#cfe8f4" };
    const sky = night
      ? '<path d="M62 20a18 18 0 1 0 17 25 15 15 0 0 1-17-25z" fill="#f4e7b5"/><g fill="#dfe8f2"><circle cx="24" cy="66" r="1.2"/><circle cx="112" cy="26" r="1.4"/><circle cx="158" cy="52" r="1"/><circle cx="204" cy="22" r="1.4"/><circle cx="262" cy="40" r="1.1"/><circle cx="318" cy="20" r="1.3"/><circle cx="368" cy="44" r="1"/></g>'
      : '<circle cx="52" cy="38" r="15" fill="#ffd869"/><path d="M112 40h44a10 10 0 0 0-4-19 14 14 0 0 0-26-3 11 11 0 0 0-14 22z" fill="#fff"/>';
    const tree = (x) => `<g transform="translate(${x} 76)"><path d="M23 78V62h7v16z" fill="${c.trunk}"/><path d="M26.5 0l25 40h-10l15 24h-60l15-24h-10z" fill="${c.tree}"/></g>`;
    const lamp = `${night ? '<path d="M144 74L98 174h92z" fill="#ffdf94" opacity=".13"/>' : ""}<path d="M120 178V70q0-8 8-8h16" fill="none" stroke="#77828c" stroke-width="4"/><path d="M136 62h18l4 9h-26z" fill="#77828c"/>${night ? '<rect x="136" y="71" width="18" height="4" rx="2" fill="#ffe9b0"/>' : ""}`;
    const lorry = `<path d="M44 76h102v72H28v-44z" fill="${c.box}"/><path d="M44 76h10l-16 72H28v-44z" fill="${c.edge}"/><rect x="54" y="132" width="92" height="6" fill="${c.cab}"/>
      <path transform="translate(79 83) scale(1.75)" fill="${c.cab}" d="M21.82,15.42L19.32,19.75C18.83,20.61 17.92,21.06 17,21H15V23L12.5,18.5L15,14V16H17.82L15.6,12.15L19.93,9.65L21.73,12.77C22.25,13.54 22.32,14.57 21.82,15.42M9.21,3.06H14.21C15.19,3.06 16.04,3.63 16.45,4.45L17.45,6.19L19.18,5.19L16.54,9.6L11.39,9.69L13.12,8.69L11.71,6.24L9.5,10.09L5.16,7.59L6.96,4.47C7.37,3.64 8.22,3.06 9.21,3.06M5.05,19.76L2.55,15.43C2.06,14.58 2.13,13.56 2.64,12.79L3.64,11.06L1.91,10.06L7.05,10.14L9.7,14.56L7.97,13.56L6.56,16H11V21H7.4C6.47,21.07 5.55,20.61 5.05,19.76Z"/>
      <path d="M150 96h26q7 0 10 7l10 24v21h-46z" fill="${c.cab}"/><path d="M157 103h18q4 0 5 4l7 17h-30z" fill="${c.glass}"/><rect class="beacon" x="158" y="90" width="12" height="6" rx="3" fill="#ff9f1c"/>
      ${night ? '<path d="M196 137l70-14v36z" fill="#ffe9b0" opacity=".2"/>' : ""}<rect x="190" y="134" width="7" height="6" rx="2" fill="#ffe08a"/><rect x="28" y="147" width="170" height="6" fill="#353b41"/>
      <g fill="#23282d"><circle cx="58" cy="154" r="12"/><circle cx="86" cy="154" r="12"/><circle cx="172" cy="154" r="12"/></g><g fill="#aab2b9"><circle cx="58" cy="154" r="5"/><circle cx="86" cy="154" r="5"/><circle cx="172" cy="154" r="5"/></g>`;

    const shown = types.slice(0, 4);
    const n = shown.length;
    // [width, first x, step, bottom] in the picture's own units
    const [w, x0, step, bottom] = out
      ? truck ? [n < 3 ? 50 : 44, 208, n < 3 ? 54 : 45, 184] : [n < 3 ? 50 : 44, n < 3 ? 178 : 170, n < 3 ? 56 : 47, 184]
      : [32, 282 - n * 33, 33, 155];
    const bins = shown.map((type, i) => {
      const top = bottom - (w * 173) / 120;
      return `<div style="position:absolute;left:${((x0 + i * step) / 392) * 100}%;top:${(top / 190) * 100}%;width:${(w / 392) * 100}%">${this._bin(type, 1, false).replace('class="bin"', 'class="bin" style="position:relative"')}</div>`;
    }).join("");
    return `<div class="scene"><svg viewBox="0 0 392 190" aria-hidden="true"><rect width="392" height="190" fill="${c.sky}"/>${sky}
      <path d="M0 118q60-34 128-12t130-8q70-24 134 8v50H0z" fill="${c.h1}"/><path d="M0 134q90-22 190-6t202-8v34H0z" fill="${c.h2}"/>
      <path d="M288 92h82v62h-82z" fill="${c.wall}"/><path d="M278 94l51-38 51 38z" fill="${c.roof}"/><rect x="300" y="106" width="20" height="20" rx="2" fill="${c.win}"/><rect x="337" y="110" width="21" height="44" rx="2" fill="${c.door}"/>
      ${tree(truck ? 208 : 29)}<rect y="152" width="392" height="22" fill="${c.road}"/><path d="M8 163h22M50 163h22M92 163h22M134 163h22M176 163h22M218 163h22M260 163h22M302 163h22M344 163h22" stroke="#fff" stroke-width="2" opacity="${c.line}"/>
      <rect y="172" width="392" height="18" fill="${c.walk}"/><rect y="172" width="392" height="3" fill="${c.kerb}"/>${truck ? lorry : lamp}</svg>${bins}</div>`;
  }
}

/* -------------------------------------------------------------- 2. bins */

class WasteBinsCard extends WasteCard {
  static formFields() {
    return [TITLE_FIELD, DAYS_FIELD];
  }

  getCardSize() {
    return 5;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  static css = `
    .bins { display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); gap: 16px 8px; padding-top: 12px; }
    .one { display: flex; flex-direction: column; align-items: center; text-align: center; border-radius: 12px; padding: 8px 2px; min-width: 0; }
    .one[aria-expanded="true"] { background: var(--secondary-background-color); }
    .one .bin { width: 84px; margin-bottom: 8px; }
    .one .count { font-size: 20px; line-height: 26px; font-weight: 700; }
    .one .name { font-size: 15px; line-height: 20px; max-width: 100%; overflow-wrap: anywhere; }
    .one .date { font-size: 14px; line-height: 20px; }
    .detail { margin-top: 12px; }
    .detail .head { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 500; padding-bottom: 8px; }
  `;

  _act(act, arg) {
    if (act !== "type") return super._act(act, arg);
    this._open = this._open === arg ? undefined : arg;
    this._render();
  }

  content() {
    const types = byType(this._upcoming);
    const bins = types.map(({ type, dates }) => {
      const days = this._until(dates[0]);
      const second = days === 0 && dates[1];
      const sub = days > 0 ? this._short(dates[0]) : second ? this._t("then", this._short(second)) : "";
      const style = this._style(type);
      return `<button class="one" data-act="type" data-arg="${esc(type)}" aria-expanded="${this._open === type}">${this._bin(type, Math.max(0.08, 1 - days / 30), days === 0)}<span class="count">${esc(this._count(dates[0]))}</span><span class="name">${esc(shortName(style.name))}</span><span class="date muted">${esc(sub)}</span></button>`;
    }).join("");
    const open = types.find((t) => t.type === this._open);
    const detail = open
      ? `<div class="detail"><div class="head">${this._icon(open.type)}<span>${esc(this._style(open.type).name)}</span></div><div class="rows">${open.dates.slice(0, 6).map((d) => `<div class="row"><span class="name">${esc(this._long(d))}</span><span class="count muted">${esc(this._count(d))}</span></div>`).join("")}</div></div>`
      : "";
    return `<div class="pad">${this._heading(this._t("bins"))}<div class="bins">${bins}</div>${detail}</div>`;
  }
}

/* ------------------------------------------------------------- 3. month */

class WasteMonthCard extends WasteCard {
  static showsEmpty = true;

  static formFields() {
    return [TITLE_FIELD];
  }

  getCardSize() {
    return 8;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 7, rows: "auto" };
  }

  static css = `
    .nav { display: flex; align-items: center; justify-content: space-between; margin: -4px -8px 8px; }
    .nav button { width: 44px; height: 44px; border-radius: 22px; display: flex; align-items: center; justify-content: center; }
    .nav button[disabled] { opacity: .3; cursor: default; }
    .failed { padding: 14px 0 0; }
    .grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
    .wd { text-align: center; font-size: 13px; line-height: 20px; }
    .day { height: 46px; border-radius: 10px; font-size: 16px; text-align: center; }
    .day.has, .day.today { font-weight: 700; }
    .day.today:not(.has) { background: var(--secondary-background-color); }
    .day.today.has { text-decoration: underline; text-underline-offset: 3px; }
    .day.past { opacity: .55; }
    .day[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--card-background-color, #fff), 0 0 0 4px var(--primary-color); }
    .legend { display: flex; flex-wrap: wrap; gap: 6px 16px; padding: 14px 0; font-size: 14px; line-height: 20px; }
    .legend span { display: flex; align-items: center; gap: 6px; }
    .legend i { width: 14px; height: 14px; border-radius: 4px; flex: none; }
    .sel { border-top: 1px solid var(--divider-color); padding-top: 14px; display: flex; justify-content: space-between; gap: 12px; line-height: 22px; }
    .sel b { font-weight: 500; font-size: 16px; }
    .sel strong { white-space: nowrap; }
  `;

  get _month() {
    return this._view || this._now.key.slice(0, 7);
  }

  _range() {
    const [y, m] = this._month.split("-").map(Number);
    return `${this._month}-01|${new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 10)}`;
  }

  _act(act, arg) {
    if (act === "day") {
      this._day = arg;
      this._render();
    } else if (act === "month") {
      const [y, m] = this._month.split("-").map(Number);
      const view = new Date(Date.UTC(y, m - 1 + Number(arg), 1)).toISOString().slice(0, 7);
      // Back on the current month the card moves on with the calendar again.
      this._view = view === this._now.key.slice(0, 7) ? undefined : view;
      this._day = undefined;
      this._pickups = [];
      this._events = {};
      this._render();
      this._update();
    } else super._act(act, arg);
  }

  /** 0 = Sunday ... 6 = Saturday, as set in the user's profile. */
  _firstWeekday() {
    const names = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const set = names.indexOf(this._hass.locale?.first_weekday);
    if (set >= 0) return set;
    try {
      const locale = new Intl.Locale(this._lang);
      return (locale.getWeekInfo?.() || locale.weekInfo).firstDay % 7;
    } catch {
      return 1;
    }
  }

  content() {
    const month = this._month;
    const first = dayNumber(`${month}-01`);
    const length = dayNumber(this._range().split("|")[1]) - first;
    const start = this._firstWeekday();
    const offset = (new Date(first * DAY_MS).getUTCDay() - start + 7) % 7;
    const days = new Map(byDate(this._pickups).map((d) => [d.date, d.types]));
    const today = this._now.key;
    const selected = this._day || [...days.keys()].find((d) => d >= today) || (month === today.slice(0, 7) ? today : undefined);

    const weekdays = Array.from({ length: 7 }, (_, i) => {
      // 1970-01-04 was a Sunday
      const key = dayKey(3 + start + i);
      return `<div class="wd muted">${esc(this._date(key, { weekday: "short" }))}</div>`;
    }).join("");
    const cells = Array.from({ length }, (_, i) => {
      const key = dayKey(first + i);
      const types = days.get(key) || [];
      const styles = types.map((type) => this._style(type).solid);
      const part = 100 / (styles.length || 1);
      const bg = styles.map((s, j) => `${css(s.bg)} ${j * part}% ${(j + 1) * part}%`).join(",");
      const dark = styles.filter((s) => s.fg === INK).length;
      // Mixed light and dark halves: white text with an outline reads on both.
      const text = dark && dark < styles.length ? "color:#fff;text-shadow:0 0 3px #000,0 0 3px #000" : `color:${css(dark ? INK : WHITE)}`;
      const look = styles.length ? `background:linear-gradient(135deg,${bg});${text}` : "";
      const cls = ["day", types.length && "has", key === today && "today", key < today && "past"].filter(Boolean).join(" ");
      const label = [this._long(key), types.length && this._names(types)].filter(Boolean).join(": ");
      return `<button class="${cls}" data-act="day" data-arg="${key}" aria-pressed="${key === selected}" aria-label="${esc(label)}" style="${i ? "" : `grid-column-start:${offset + 1};`}${look}">${i + 1}</button>`;
    }).join("");
    const legend = byType(this._pickups).map(({ type }) => `<span><i style="background:${css(this._style(type).solid.bg)}"></i>${esc(shortName(this._style(type).name))}</span>`).join("");
    const chosen = selected && days.get(selected);
    const detail = selected
      ? `<div class="sel"><div><b>${esc(this._long(selected))}</b><div class="muted">${esc(chosen ? this._names(chosen) : this._error || this._loading || selected < today ? "" : this._t("none"))}</div></div>${chosen && selected >= today ? `<strong>${esc(this._relative(selected))}</strong>` : ""}</div>`
      : "";
    // The integration drops past collections, so there is nothing to see before this month.
    const oldest = this._config.calendars.every((id) => this._hass.states[id]?.attributes?.waste_types) && month <= today.slice(0, 7);
    const arrow = (step, icon, label) => `<button data-act="month" data-arg="${step}" aria-label="${esc(this._t(label))}"${step < 0 && oldest ? " disabled" : ""}><ha-icon icon="${icon}" aria-hidden="true"></ha-icon></button>`;
    return `<div class="pad">${this._heading("")}<div class="nav">${arrow(-1, "mdi:chevron-left", "prev")}<div class="title">${esc(this._date(`${month}-01`, { year: "numeric", month: "long" }))}</div>${arrow(1, "mdi:chevron-right", "next")}</div>
      <div class="grid">${weekdays}${cells}</div>${this._error ? `<div class="message failed"><span>${esc(this._t("error"))}</span>${this._retry()}</div>` : ""}<div class="legend muted">${legend}</div>${detail}</div>`;
  }
}

/* ---------------------------------------------------------- 4. timeline */

class WasteTimelineCard extends WasteCard {
  static formFields() {
    return [TITLE_FIELD, { name: "weeks", default: 4, selector: { number: { min: 2, max: 8, mode: "slider" } } }];
  }

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  static css = `
    .now { display: flex; align-items: center; gap: 14px; border-radius: 10px; padding: 14px 16px; }
    .now .when { font-size: 24px; line-height: 30px; font-weight: 700; }
    .now .what { font-size: 15px; line-height: 20px; }
    .now > div { flex: 1; min-width: 0; }
    .now ha-icon { --mdc-icon-size: 36px; }
    .now .date { font-size: 14px; white-space: nowrap; }
    .title + .now { margin-top: 12px; }
    .lane { padding-top: 16px; }
    .lane .head { display: flex; align-items: center; gap: 8px; font-size: 14px; line-height: 24px; }
    .lane .head b { flex: 1; min-width: 0; font-size: 15px; font-weight: 500; overflow-wrap: anywhere; }
    .track { position: relative; height: 40px; margin: 4px 16px 0; }
    .track::before { content: ""; position: absolute; left: 0; right: 0; top: 18px; height: 4px; border-radius: 2px; background: var(--divider-color); }
    .dot { position: absolute; top: 4px; width: 32px; height: 32px; margin-left: -16px; border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; box-shadow: 0 0 0 2px var(--card-background-color, #fff); }
    @container card (max-width: 340px) { .many .dot { width: 22px; height: 22px; top: 9px; margin-left: -11px; font-size: 12px; } .many .axis span:nth-child(even) { display: none; } }
    .axis { position: relative; height: 20px; margin: 6px 16px 0; font-size: 13px; line-height: 20px; }
    .axis span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
  `;

  content() {
    const span = this._config.weeks * 7;
    const pickups = this._upcoming;
    const next = byDate(pickups)[0];
    const look = this._style(next.types[0]);
    const banner = `<div class="now" style="background:${css(look.solid.bg)};color:${css(look.solid.fg)}"><ha-icon icon="${look.icon}" aria-hidden="true"></ha-icon><div><div class="when">${esc(this._relative(next.date))}</div><div class="what">${esc(this._names(next.types))}</div></div><span class="date">${esc(this._short(next.date))}</span></div>`;
    const lanes = byType(pickups).map(({ type, dates }) => {
      const style = this._style(type);
      const dots = dates.filter((d) => this._until(d) <= span).map((d) =>
        `<span class="dot" title="${esc(this._long(d))}" style="left:${(this._until(d) / span) * 100}%;background:${css(style.solid.bg)};color:${css(style.solid.fg)}">${Number(d.slice(8))}</span>`).join("");
      return `<div class="lane"><div class="head">${this._icon(type)}<b>${esc(style.name)}</b><span class="muted">${esc(this._relative(dates[0]))}</span></div><div class="track">${dots}</div></div>`;
    }).join("");
    const step = this._config.weeks > 5 ? 2 : 1;
    const marks = [];
    for (let week = 0; week <= this._config.weeks; week += step) {
      const key = dayKey(dayNumber(this._now.key) + week * 7);
      marks.push(`<span style="left:${((week * 7) / span) * 100}%">${esc(week ? new Intl.NumberFormat(this._lang, { style: "unit", unit: "week", unitDisplay: "short" }).format(week) : this._relative(key))}</span>`);
    }
    return `<div class="pad${this._config.weeks > 5 ? " many" : ""}">${this._heading("")}${banner}${lanes}<div class="axis muted" aria-hidden="true">${marks.join("")}</div></div>`;
  }
}

/* -------------------------------------------------------------- 5. line */

class WasteLineCard extends WasteCard {
  static formFields() {
    return [...DUTY_FIELDS, DAYS_FIELD];
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  static css = `
    ha-card { display: flex; align-items: center; }
    .line { flex: 1; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 10px 12px; }
    .open { flex: 1 1 150px; min-width: 0; display: flex; align-items: center; gap: 12px; border-radius: 22px; }
    .icons { display: flex; flex: none; }
    .icons span { width: 44px; height: 44px; border-radius: 22px; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 2px var(--card-background-color, #fff); }
    .icons span + span { margin-left: -14px; }
    .text { min-width: 0; }
    .text b { display: block; font-size: 17px; line-height: 24px; }
    .text span { display: block; font-size: 14px; line-height: 20px; overflow-wrap: anywhere; }
  `;

  content() {
    const { next, duty } = this._lead();
    const days = this._until(next.date);
    const same = this._upcoming.filter((p) => p.date > next.date && next.types.includes(p.type))[0];
    const names = this._names(next.types, true);
    const extra = days > 1 ? this._long(next.date) : days === 0 && same ? this._t("then", this._short(same.date)) : "";
    const icons = next.types.slice(0, 4).map((type) => {
      const style = this._style(type);
      return `<span style="background:${css(style.solid.bg)};color:${css(style.solid.fg)}"><ha-icon icon="${style.icon}"></ha-icon></span>`;
    }).join("");
    return `<div class="line"><button class="open" data-act="more" data-arg="${esc(this._calendarOf(next.types[0]))}"><span class="icons" aria-hidden="true">${icons}</span><span class="text"><b>${esc(this._relative(next.date))}</b><span class="muted">${esc([names, extra, this._by(next.date)].filter(Boolean).join(" · "))}</span></span></button>${this._button(duty)}</div>`;
  }
}

/* ------------------------------------------------------------- 6. truck */

const picture = (name) => new URL(`${name}.webp?v=${CARD_VERSION}`, import.meta.url).href;

/** The street card with a rendered picture. The pictures load only where this card is used. */
class WasteTruckCard extends WasteStreetCard {
  static scenes = ["theme", "auto", "day", "night"];

  static css = `${WasteStreetCard.css}
    .photo { position: relative; aspect-ratio: 1400 / 784; max-width: 640px; margin: 0 auto -4px;
      mask-image: linear-gradient(#000 93%, transparent), linear-gradient(90deg, transparent, #000 5%, #000 97%, transparent); mask-composite: intersect; }
    .photo.failed { display: none; }
    .photo img { display: block; position: absolute; width: 100%; height: 100%; }
    .photo > div { position: absolute; aspect-ratio: 240 / 235; container-type: inline-size; isolation: isolate; }
    .photo .tint { position: absolute; inset: 0; mix-blend-mode: multiply; mask-size: 100% 100%; }
    .photo ha-icon { position: absolute; left: 29%; top: 62%; transform: translate(-50%, -50%) skewY(14deg) scaleX(.85); --mdc-icon-size: 21cqw; display: flex; }
  `;

  setConfig(config) {
    super.setConfig({ scene: "theme", ...config });
  }

  _render() {
    super._render();
    for (const img of this.shadowRoot.querySelectorAll(".photo img")) {
      img.addEventListener("error", () => {
        console.warn("ha-waste-collection-cards: picture not found:", img.src);
        img.closest(".photo")?.classList.add("failed");
      });
    }
  }

  _scene(types) {
    const mode = this._night() ? "night" : "day";
    const isTree = (type) => this._style(type).icon === "mdi:pine-tree";
    const shown = [...types].sort((a, b) => isTree(a) - isTree(b)).slice(0, 4);
    // [left, top, width] on the 1400 x 784 picture, along the pavement
    const bins = [[412, 403, 242], [309, 378, 240], [207, 353, 238], [107, 329, 236]];
    const trees = [[437, 369, 169], [333, 344, 168], [231, 320, 166], [131, 296, 165]];
    const things = shown.map((type, i) => {
      const at = ([left, top, width]) => `left:${(left / 14).toFixed(2)}%;top:${(top / 7.84).toFixed(2)}%;width:${(width / 14).toFixed(2)}%`;
      if (isTree(type)) return `<div style="${at(trees[i])};aspect-ratio:165/265"><img src="${picture(`tree-${mode}`)}" alt=""></div>`;
      const style = this._style(type);
      const ink = luminance(style.rgb) > 0.3 ? INK : WHITE;
      const mask = `url('${picture("bin-mask")}')`;
      return `<div style="${at(bins[i])}"><img src="${picture(`bin-${mode}`)}" alt=""><div class="tint" style="background:${css(style.rgb)};mask-image:${mask}"></div><ha-icon icon="${style.icon}" style="color:${css(ink)};opacity:${mode === "night" ? 0.75 : 0.9}"></ha-icon></div>`;
    });
    // The nearer bins stand in front of the farther ones.
    return `<div class="photo" aria-hidden="true"><img src="${picture(`truck-${mode}`)}" alt="">${things.reverse().join("")}</div>`;
  }
}

/* ---------------------------------------------------------- registration */

const CARDS = [
  ["waste-collection-street-card", WasteStreetCard, "Waste Cards: Street", "A street scene with the bins and the truck, and the next date of every waste type.", "Utcakép", "Utcakép a kukákkal és a kukásautóval, alatta minden hulladékfajta következő napja."],
  ["waste-collection-truck-card", WasteTruckCard, "Waste Cards: Truck", "A rendered garbage truck with the bins of the next collection, and the next date of every waste type.", "Kukásautó", "Kukásautó a következő szállítás kukáival, alatta minden hulladékfajta következő napja."],
  ["waste-bins-card", WasteBinsCard, "Waste Cards: Bins", "One bin per waste type that fills up as its collection day comes closer.", "Kukák", "Hulladékfajtánként egy kuka, amely a szállítás közeledtével megtelik."],
  ["waste-month-card", WasteMonthCard, "Waste Cards: Month", "A month calendar with the collection days in the colors of the waste types.", "Havi naptár", "Havi naptár a szállítási napokkal, a hulladékfajták színeivel."],
  ["waste-timeline-card", WasteTimelineCard, "Waste Cards: Timeline", "The coming weeks at a glance, one line per waste type.", "Idővonal", "A következő hetek egy pillantásra, hulladékfajtánként egy sorban."],
  ["waste-line-card", WasteLineCard, "Waste Cards: One line", "The next collection in a single row, with a button for when the bins are out.", "Egysoros", "A következő szállítás egyetlen sorban, „Kitettem” gombbal."],
];

define("waste-collection-cards-editor", WasteCardEditor);
/** Hungarian texts in the list of cards; the English name stays findable there. Read only when the list opens, as the language is not known before. */
const inHungarian = () => {
  const hass = document.querySelector("home-assistant")?.hass;
  return String(hass?.locale?.language || hass?.language || "").startsWith("hu");
};
window.customCards = window.customCards || [];
for (const [type, cls, name, description, nameHu, descriptionHu] of CARDS) {
  define(type, cls);
  if (window.customCards.some((card) => card.type === type)) continue;
  window.customCards.push({
    type,
    get name() {
      return inHungarian() ? `Hulladék: ${nameHu}` : name;
    },
    get description() {
      return inHungarian() ? `${descriptionHu} (${name})` : description;
    },
    preview: true,
    documentationURL: DOCS,
    getEntitySuggestion: (hass, entity) =>
      entity.startsWith("calendar.") && hass?.states?.[entity]?.attributes?.waste_types ? { config: { type: `custom:${type}`, entity } } : null,
  });
}
console.info(`%c WASTE COLLECTION CARDS %c ${CARD_VERSION} `, "background:#2e7d32;color:#fff", "background:#5f656c;color:#fff");
