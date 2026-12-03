import { games, iconBase, stores } from "./games.js";

const contributionApi = "https://github-contributions-api.jogruber.de/v4/hal0000?y=last";
const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const monthFormatter = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const numberFormatter = new Intl.NumberFormat("en-US");
const downloadFormatter = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const estimatedStoreMultiplier = 2;
const dayMs = 86_400_000;

const rangeButtons = [...document.querySelectorAll("[data-range-button]")];
const totalOutput = document.getElementById("activity-total");
const periodOutput = document.getElementById("activity-period");
const calendarOutput = document.getElementById("activity-calendar");
const weeksOutput = document.getElementById("activity-weeks");
const monthsOutput = document.getElementById("activity-months");
const keyOutput = document.getElementById("activity-key");
const backupLink = document.getElementById("activity-backup");

function parseCalendar(payload) {
  if (!Array.isArray(payload?.contributions) || payload.contributions.length < 365) {
    throw new Error("Contribution calendar is incomplete.");
  }

  const days = payload.contributions.map(({ date, count, level }) => {
    const timestamp = Date.parse(date + "T00:00:00Z");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(timestamp) ||
        new Date(timestamp).toISOString().slice(0, 10) !== date || !Number.isSafeInteger(count) ||
        count < 0 || !Number.isInteger(level) || level < 0 || level > 4) {
      throw new Error("Contribution calendar returned an invalid day.");
    }
    return { timestamp, count, level };
  });
  const calendarIsContiguous = days.every((day, index) => !index || day.timestamp === days[index - 1].timestamp + dayMs);
  const age = Date.now() - days.at(-1).timestamp;
  if (!calendarIsContiguous || age > 2 * dayMs || age < -dayMs) {
    throw new Error("Contribution calendar is not current.");
  }
  return days;
}

function renderCalendar(allDays, range) {
  const days = range === "90" ? allDays.slice(-90) : allDays;
  const offset = new Date(days[0].timestamp).getUTCDay();
  const columns = Math.ceil((days.length + offset) / 7);
  const label = dateFormatter.format(days[0].timestamp) + " – " + dateFormatter.format(days.at(-1).timestamp);
  const amount = numberFormatter.format(days.reduce((sum, day) => sum + day.count, 0));

  totalOutput.textContent = amount;
  periodOutput.textContent = label;
  calendarOutput.setAttribute("aria-label", amount + " GitHub contributions, " + label);
  calendarOutput.dataset.range = range;
  calendarOutput.style.setProperty("--columns", columns);

  const tiles = document.createDocumentFragment();
  const ticks = document.createDocumentFragment();
  let lastTick = -4;
  for (const [index, day] of days.entries()) {
    const cell = document.createElement("span");
    const date = new Date(day.timestamp);
    const slot = index + offset;
    const week = Math.floor(slot / 7);
    cell.className = "activity-cell";
    cell.dataset.level = day.level;
    cell.title = dateFormatter.format(date) + " · " + day.count + (day.count === 1 ? " contribution" : " contributions");
    cell.style.gridColumn = week + 1;
    cell.style.gridRow = slot % 7 + 1;
    tiles.append(cell);

    const shouldLabelMonth = date.getUTCDate() === 1 || (index === 0 && date.getUTCDate() < 24);
    if (shouldLabelMonth && week - lastTick >= 3 && week < columns - 1) {
      const month = document.createElement("span");
      month.textContent = monthFormatter.format(date);
      month.style.gridColumn = (week + 1) + " / span " + Math.min(4, columns - week);
      ticks.append(month);
      lastTick = week;
    }
  }
  weeksOutput.replaceChildren(tiles);
  monthsOutput.replaceChildren(ticks);

  for (const button of rangeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.rangeButton === range));
  }
}

async function startCalendar() {
  try {
    const response = await fetch(contributionApi, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Contribution calendar is unavailable.");

    const days = parseCalendar(await response.json());
    renderCalendar(days, "year");
    calendarOutput.hidden = false;
    keyOutput.hidden = false;

    for (const button of rangeButtons) {
      button.disabled = false;
      button.addEventListener("click", () => renderCalendar(days, button.dataset.rangeButton));
    }
  } catch {
    totalOutput.textContent = "Contribution history";
    totalOutput.classList.add("unavailable");
    periodOutput.textContent = "Open GitHub for the current year view.";
    backupLink.hidden = false;
  }
}

function renderGame(game) {
  const item = document.createElement("li");
  item.className = "game";
  const head = document.createElement("div");
  head.className = "game-head";
  const logo = new Image(56, 56);
  logo.src = game.logo;
  logo.alt = "";
  logo.className = "game-logo";
  logo.loading = "lazy";
  const text = document.createElement("div");
  const name = document.createElement("h5");
  name.className = "game-title";
  name.textContent = game.name;
  const genre = document.createElement("p");
  genre.className = "game-genre";
  genre.textContent = game.genre;
  const estimatedDownloads = document.createElement("p");
  estimatedDownloads.className = "game-reach";
  estimatedDownloads.textContent = "~" + downloadFormatter.format(game.googlePlayDownloadFloor * estimatedStoreMultiplier) + " est. across both stores";
  text.append(name, genre, estimatedDownloads);
  head.append(logo, text);

  const row = document.createElement("div");
  row.className = "store-row";
  for (const [id, url] of Object.entries(game.links)) {
    const store = stores[id];
    const link = document.createElement("a");
    const downloadBand = id === "googleplay" ? downloadFormatter.format(game.googlePlayDownloadFloor) + "+" : "";
    link.className = "store-link";
    link.href = url;
    const label = game.name + " on " + store.name;
    link.setAttribute("aria-label", downloadBand ? label + ", " + downloadBand + " downloads" : label);
    const icon = new Image(16, 16);
    icon.alt = "";
    icon.src = iconBase + store.icon + ".svg";
    link.append(icon, document.createTextNode(store.name));
    if (downloadBand) {
      const downloads = document.createElement("span");
      downloads.className = "store-downloads";
      downloads.textContent = downloadBand;
      link.append(downloads);
    }
    row.append(link);
  }

  item.append(head, row);
  return item;
}

document.getElementById("game-grid").append(...games.map(renderGame));
const totalDownloads = games.reduce((sum, game) => sum + game.googlePlayDownloadFloor, 0);
document.getElementById("store-total").textContent = "~" + downloadFormatter.format(totalDownloads * estimatedStoreMultiplier);
document.getElementById("store-play-total").textContent = downloadFormatter.format(totalDownloads) + "+";
document.getElementById("store-proof").hidden = false;
startCalendar();
