// Run with: node --test
import assert from "node:assert/strict";
import test from "node:test";

globalThis.HTMLElement = class {};
globalThis.customElements = { get: () => undefined, define() {} };
globalThis.window = {};
const card = await import("../dist/ha-waste-collection-cards.js");

test("today follows the home's time zone", () => {
  const at = new Date("2026-12-31T23:30:00Z");
  assert.deepEqual(card.zonedNow(at, "Europe/Budapest"), { key: "2027-01-01", hour: 0 });
  assert.deepEqual(card.zonedNow(at, "America/New_York"), { key: "2026-12-31", hour: 18 });
});

test("days are counted across a clock change", () => {
  assert.equal(card.dayNumber("2027-03-29") - card.dayNumber("2027-03-27"), 2);
  assert.equal(card.dayKey(card.dayNumber("2026-12-31") + 1), "2027-01-01");
});

test("events are sorted, made unique and broken ones skipped", () => {
  const events = [
    { summary: "Paper", start: { date: "2027-01-08" } },
    { summary: "Bio", start: { date: "2027-01-07" } },
    { summary: "Bio", start: { date: "2027-01-07" } },
    { summary: "Glass", start: { dateTime: "2027-01-07T23:30:00Z" } },
    { summary: " ", start: { date: "2027-01-07" } },
    { summary: "X", start: { dateTime: "nonsense" } },
    null,
  ];
  assert.deepEqual(card.toPickups(events, "Europe/Budapest"), [
    { date: "2027-01-07", type: "Bio" },
    { date: "2027-01-08", type: "Glass" },
    { date: "2027-01-08", type: "Paper" },
  ]);
  assert.deepEqual(card.toPickups({ message: "error" }, "UTC"), []);
});

test("grouping", () => {
  const pickups = [{ date: "2027-01-07", type: "Bio" }, { date: "2027-01-07", type: "Glass" }, { date: "2027-01-14", type: "Bio" }];
  assert.deepEqual(card.byDate(pickups).map((d) => d.types.length), [2, 1]);
  assert.deepEqual(card.byType(pickups)[0], { type: "Bio", dates: ["2027-01-07", "2027-01-14"] });
});

test("text on every waste color is readable", () => {
  for (const hex of ["#6B6B6B", "#2196F3", "#2E7D32", "#FFEB3B", "#FFC107", "#fff", "#000", "#795548", "#F44336", "#8BC34A"]) {
    const rgb = card.parseHex(hex);
    for (const [dark, ground] of [[false, [255, 255, 255]], [true, [28, 31, 35]]]) {
      const { bg, fg } = card.solid(rgb, dark);
      assert.ok(card.contrast(bg, fg) >= 4.5, `solid ${hex} dark=${dark}`);
      assert.ok(card.contrast(bg, ground) >= 1.3, `solid ${hex} is lost on the card, dark=${dark}`);
    }
    assert.ok(card.contrast(card.accent(rgb, true), [28, 31, 35]) >= 4.5, `accent dark ${hex}`);
    assert.ok(card.contrast(card.accent(rgb, false), [255, 255, 255]) >= 3, `accent light ${hex}`);
  }
  assert.equal(card.parseHex("red;}"), null);
});

test("short Hungarian names", () => {
  assert.equal(card.shortName("Vegyes hulladék"), "Vegyes");
  assert.equal(card.shortName("Zöldhulladék"), "Zöld");
  assert.equal(card.shortName("Hulladék"), "Hulladék");
  assert.equal(card.shortName("Paper"), "Paper");
});

test("when the bins have to go out", () => {
  const dates = ["2027-01-21", "2027-01-22", "2027-01-28"];
  const due = (key, hour, from = 12) => card.dueDate(dates, { key, hour }, from);
  assert.equal(due("2027-01-20", 11), undefined);
  assert.equal(due("2027-01-20", 12), "2027-01-21");
  assert.equal(due("2027-01-21", 5), "2027-01-21");
  assert.equal(due("2027-01-21", 18), "2027-01-22", "the second of two days in a row");
  assert.equal(due("2027-01-22", 18), undefined);
  assert.equal(due("2027-01-27", 17, 18), undefined);
});

test("times", () => {
  for (const value of ["6:00", "06:00", "06:00:00", 6, 360]) assert.equal(card.parseTime(value), 360);
  assert.equal(card.parseTime("0:30"), 30);
  for (const value of ["", undefined, "24:00", "6", "evening", -1, 5000]) assert.equal(card.parseTime(value), null);
});

test("the editor stores only what differs from the calendar", () => {
  const hass = { states: { "calendar.a": { attributes: { waste_types: { Paper: { icon: "mdi:newspaper", color: "#2196F3" } } } } } };
  const paper = card.lookOf(hass, ["calendar.a"], "Paper");
  assert.deepEqual(paper, { name: "Paper", icon: "mdi:newspaper", rgb: [33, 150, 243] });
  const config = { entity: "calendar.a", types: { Bio: { color: "#00ff00" } } };
  const same = { name: "", icon: "mdi:newspaper", color: [33, 150, 243] };
  assert.deepEqual(card.withType(config, "Paper", same, paper), config);
  const yellow = card.withType(config, "Paper", { ...same, color: [251, 192, 45] }, paper);
  assert.deepEqual(yellow.types, { Bio: { color: "#00ff00" }, Paper: { color: "#fbc02d" } });
  assert.deepEqual(card.lookOf(hass, ["calendar.a"], "Paper", yellow.types.Paper).rgb, [251, 192, 45]);
  assert.deepEqual(card.withType(yellow, "Paper", {}, paper), config);
  assert.deepEqual(card.withType(config, "Bio", {}, card.lookOf(hass, [], "Bio")), { entity: "calendar.a" });
});

test("the date helper is created once and starts as not out", async () => {
  const items = [];
  const calls = [];
  const hass = {
    callWS: async ({ type, ...data }) => {
      if (type === "input_datetime/list") return [...items];
      if (type === "config/entity_registry/list") return items.map((item) => ({ platform: "input_datetime", unique_id: item.id, entity_id: `input_datetime.${item.id}` }));
      items.push({ ...data, id: "bins_out" });
      return items.at(-1);
    },
    callService: async (...call) => calls.push(call),
  };
  assert.equal(await card.dateHelper(hass, "Bins out"), "input_datetime.bins_out");
  assert.equal(await card.dateHelper(hass, "Bins out"), "input_datetime.bins_out");
  assert.equal(items.length, 1);
  assert.deepEqual(calls, [["input_datetime", "set_datetime", { entity_id: "input_datetime.bins_out", date: "1970-01-01" }]]);
});
