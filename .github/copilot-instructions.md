# Waste Collection Cards

Five Home Assistant dashboard cards that read the calendar of the mampfes/hacs_waste_collection_schedule integration. Distributed through HACS as a dashboard plugin.

## Layout

- `dist/ha-waste-collection-cards.js`: all five cards in one hand-written file. There is no build step, no bundler and no dependencies; this file is the source and what users install.
- `tests/cards.test.mjs`: tests of the date, grouping and color functions (`npm test`).
- `tests/demo.html`: shows every card with a made-up calendar, without Home Assistant.
- `README.md`: the documentation, including every configuration option.

## Rules for changes

- Keep it one plain JavaScript file that runs in the browser as it is.
- Collection days are civil dates (`YYYY-MM-DD`). Never build them with the browser's local time; "today" is the date in Home Assistant's time zone.
- Waste type names, icons and colors come from the calendar's `waste_types` attribute, and any provider in any country can be behind it. Assume neither a type nor a color, and handle a missing attribute.
- Every value from a state, the calendar or the configuration that goes into HTML is escaped with `esc()`; colors go through `parseHex`, icons through the pattern in `_style`.
- `set hass` runs on every state change in Home Assistant. It must not request events or render unless something the card shows has changed.
- Handle a missing or unavailable calendar and a failed request without throwing.
- Dates, day counts and lists come from `Intl`. Any other new text needs an entry in every language of `TEXT`.
- A new option needs a field in the visual editor (English and Hungarian label) and a line in the README.
- A release is a new `CARD_VERSION`; pushing it to `main` publishes the release with the last commit message as its notes.

## When you review a pull request

- Look for real defects first: wrong days around midnight or a clock change, unescaped values, requests in a loop, timers that are not removed.
- Say what breaks and for whom. Skip style remarks.
