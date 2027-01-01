<p align="center"><img src="https://raw.githubusercontent.com/adkulik/ha-waste-collection-cards/main/images/logo.png" alt="Waste Collection Cards logo" width="128"></p>

# Waste Collection Cards

[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=adkulik&repository=ha-waste-collection-cards&category=plugin)
[![GitHub release](https://img.shields.io/github/v/release/adkulik/ha-waste-collection-cards)](https://github.com/adkulik/ha-waste-collection-cards/releases)
[![License](https://img.shields.io/github/license/adkulik/ha-waste-collection-cards)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-adkulik-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/adkulik)
[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-adkulik-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/adkulik)

Six Home Assistant dashboard cards for your waste collection calendar. They are made for the [Waste Collection Schedule](https://github.com/mampfes/hacs_waste_collection_schedule) integration and work with every provider it supports, in any country.

![Five of the cards in a light theme](https://raw.githubusercontent.com/adkulik/ha-waste-collection-cards/main/images/preview-light.png)

![Five of the cards in a dark theme, on the evening before a collection](https://raw.githubusercontent.com/adkulik/ha-waste-collection-cards/main/images/preview-dark.png)

![The truck card in a light and a dark theme](https://raw.githubusercontent.com/adkulik/ha-waste-collection-cards/main/images/preview-truck.png)

## Cards

| Card | Type | What it shows |
| --- | --- | --- |
| **Street** | `custom:waste-collection-street-card` | A street scene that follows the calendar: the bins wait by the house, stand on the pavement the evening before, and the truck comes on the day. Below it the next date of every waste type. |
| **Truck** | `custom:waste-collection-truck-card` | A rendered garbage truck with the bins of the next collection in the colors of their waste types, by day or by night. Below it the same as on the street card. |
| **Bins** | `custom:waste-bins-card` | One bin per waste type that fills up as its day comes closer. Tap a bin for its next dates. |
| **Month** | `custom:waste-month-card` | A month calendar with the collection days in the colors of the waste types. Past days stay empty, because the integration only knows the coming ones. |
| **Timeline** | `custom:waste-timeline-card` | The coming weeks at a glance, one line per waste type. |
| **One line** | `custom:waste-line-card` | The next collection in a single row. |

Names, icons and colors come from the integration, so what you set there is what the cards show. You can also set them for one card in its editor, for example when your calendar comes from another integration and has no colors. The cards follow your theme and use your Home Assistant language: English, Hungarian, German, French, Italian, Dutch, Spanish, Polish, Slovak, Slovenian, Croatian, Danish, Swedish, Norwegian and Finnish. In other languages the dates are translated and the few remaining texts are in English.

## Installation

### Marketplace / HACS (recommended)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=adkulik&repository=ha-waste-collection-cards&category=plugin)

1. Open **Settings → Marketplace** (HACS on Home Assistant 2026.10 and older).
2. Search for **Waste Collection Cards** and install it. If it does not come up, add `https://github.com/adkulik/ha-waste-collection-cards` as a custom repository of the type **Dashboard** first.
3. Reload your browser.

### Manual

1. Download `ha-waste-collection-cards.js` from the [latest release](https://github.com/adkulik/ha-waste-collection-cards/releases), and for the truck card also its `.webp` pictures.
2. Copy them to `/config/www/`.
3. Add it as a dashboard resource: **Settings → Dashboards → ⋮ → Resources**, URL `/local/ha-waste-collection-cards.js`, type **JavaScript module**.

## Configuration

Edit your dashboard, choose **Add card**, and search for **Waste Cards**. Every card has a visual editor. In YAML:

```yaml
type: custom:waste-collection-street-card
entity: calendar.waste_collection
```

| Option | Cards | Default | Description |
| --- | --- | --- | --- |
| `entity` | all | **required** | The calendar of the Waste Collection Schedule integration. Other calendars work too: every event name counts as a waste type. |
| `entities` | all | – | A list of further calendars, for example of a second provider. Their collections are shown together. |
| `title` | bins, month, timeline | – | Title of the card. |
| `days` | street, truck, bins, line | `120` | How many days ahead to look. Raise it for waste that is collected only a few times a year. |
| `weeks` | timeline | `4` | Number of weeks shown, 2 to 8. |
| `scene` | street, truck | `auto`, on the truck card `theme` | `auto` follows the sun, `day` and `night` keep the picture as it is. The truck card also knows `theme`, which follows the light or dark theme. |
| `show_list` | street, truck | `true` | The next date of every waste type below the picture. |
| `done_entity` | street, truck, line | – | A date helper for the **Put out** button, see below. |
| `put_out_from` | street, truck, line | `12` | The hour from which the card reminds you on the day before. |
| `put_out_by` | street, truck, line | – | The time by which the bins have to be out, such as `"6:00"`. The card shows it next to the date. |
| `only_when_due` | street, truck, line | `false` | Shows the card only when bins have to go out: from `put_out_from` on the day before until noon on the collection day. While you edit the dashboard it is always visible. |
| `hidden_types` | all | – | A list of waste types to leave out, with their names as in the calendar. |
| `transparent` | all | `false` | Shows the card without its background and border. |
| `types` | all | – | Your own name, icon or color per waste type. The visual editor lists the waste types of the calendar. |

```yaml
type: custom:waste-bins-card
entity: calendar.waste_collection
types:
  Paper:              # the name exactly as in the calendar
    name: Paper and cardboard
    icon: mdi:newspaper
    color: "#1976d2"
```

### The "Put out" button

The button lets everyone at home see that the bins are already out. It needs a place to remember that, a date helper. Press **Create the helper** in the card's editor, and it is created and selected for you. Further cards share the same helper.

You can also create one yourself under **Settings → Devices & services → Helpers → Create helper → Date and/or time → Date**, and select it in the editor.

The button is there from noon on the day before (`put_out_from`) until noon on the collection day. Tapping it stores the collection date in the helper, so it never has to be reset. An automation can use it too, for example to remind you only while the bins are still inside:

```yaml
alias: Put out the bins
mode: queued
triggers:
  - trigger: calendar
    entity_id: calendar.waste_collection
    event: start
    offset: "-5:0:0"   # collections start at midnight, so this is 19:00 the evening before
conditions:
  - condition: template
    value_template: "{{ states('input_datetime.bins_out')[:10] != trigger.calendar_event.start[:10] }}"
actions:
  - action: notify.notify
    data:
      message: "Put out the bins: {{ trigger.calendar_event.summary }}"
```

## Development

The cards are one JavaScript file in `dist/`, without a build step; the pictures next to it are only for the truck card. Run the tests with `npm test`. To see all cards without Home Assistant, serve the repository (`python3 -m http.server`) and open `/tests/demo.html`; add `?lang=hu&dark=1` for another language or the dark theme.

## Support

These cards are free and will stay free. If you find them useful, you can support further development:

<a href="https://buymeacoffee.com/adkulik"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
<a href="https://github.com/sponsors/adkulik"><img src="https://raw.githubusercontent.com/adkulik/ha-waste-collection-cards/main/images/github-sponsors-button.png" alt="Sponsor on GitHub" height="50"></a>

## License

MIT. The waste type icons are drawn by Home Assistant (Material Design Icons); the recycling symbol on the truck is from the same set (Apache 2.0). The pictures of the truck card are rendered from a model made for these cards, see `tools/truck`. The idea of a card with a rendered truck comes from [ha-hulladeknaptar](https://github.com/tamasmarton/ha-hulladeknaptar) by Tamas Marton.
