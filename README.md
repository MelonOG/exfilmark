<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="logo-dark.png">
    <img src="logo-light.png" alt="Exfilmark" width="520">
  </picture>
</p>

<p align="center"><b>A free companion overlay for Escape from Tarkov.</b><br>
Plan your raid, find your exit and check prices without leaving the game.</p>

<p align="center"><a href="https://github.com/firemalone/exfilmark/releases/latest"><b>Download for Windows</b></a></p>

## What it is

Exfilmark is a Windows app that sits next to your game. It suggests which map to run for the quests you have open,
plans the route, shows where you are on the map, and prices your loot while you're in raid.

It runs on your PC with no account. It keeps separate progress for PvP, Season and PvE.

## Features

**Before the raid**
- **Briefing**: your best next raids, ranked by quests close to your level, with server status, the latest patch and news
- **Raid planner**: a numbered route through your quests to an exit, with a time estimate and a list of what to bring
- **Gear**: ready-made kits for the raid you planned, or build your own gun with live price, recoil and ergonomics
- **Ballistics**: every round by penetration and damage, with hits to kill
- **Season planner**: put together a seasonal character's modifiers and see the points add up

**In the raid**
- **Map and mini-map**: exits, quest spots, bosses and floors, with your position from your last screenshot
- **Exits near you**: distance and direction to the closest ways out
- **Prices on screen**: press a key to price everything visible, or just the item under your cursor
- **Raid timer**: starts by itself when the raid does

**Between raids**
- **Quests and quest tree**: progress read from the game's logs, sorted by trader and loyalty level, plus the story chapters
- **Items and Hideout**: everything your quests and hideout upgrades still need
- **Market**: price search, price alerts, flea-to-trader deals and craft profits
- **Goon tracker**: the latest player reports of where they are
- **Raid history**: your raids and survival rate per map

Themes, live backgrounds, hotkeys and overlay sizes can all be changed.

## Install

1. Download `Exfilmark-…-windows.zip` from the [latest release](https://github.com/firemalone/exfilmark/releases/latest).
2. Unzip it into a folder of its own, such as one inside Documents, and open `Exfilmark.exe`.
3. In the game, set **Settings → Graphics → Screen mode** to **Borderless**, so the overlay can show on top.
4. Set your level at the top of the Briefing.

The app isn't code-signed, so Windows may warn about an unknown publisher. You can compare the zip's SHA-256 with the one
listed on the release.

**Updating:** Exfilmark shows a button when there's a new version. Close it, replace `Exfilmark.exe`, and keep the
`userdata` folder: that's where your settings and progress are.

## How it works with the game

Exfilmark doesn't read or change the game's memory, inject anything, or send input to the game. It uses:

- the game's own **text logs**, for raids and quest progress
- the **names of your screenshots**, which contain your position
- a **picture of the game window**, only when you press a price or quest-scan key; it's read on your PC and never sent

It's an unofficial tool, and Battlestate Games hasn't approved it. Use it at your own discretion.

Nothing about you is uploaded. It downloads public data from tarkov.dev, GitHub and Steam, which see your IP address like
any website does.

## Credits

- **Game data, prices and pictures**: [tarkov.dev](https://tarkov.dev)
- **Maps**: [tarkov.dev SVG maps](https://github.com/the-hideout/tarkov-dev-svg-maps) by Shebuka and contributors, and
  tarkov.dev's map images, licensed [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- **Quest sections and story chapters**: worked out from the
  [Escape from Tarkov Wiki](https://escapefromtarkov.fandom.com/wiki/Story_chapters) and [tarkov.help](https://tarkov.help/en)
- **Season modifiers**: Battlestate's announcement, as listed by [xpjournal.com](https://xpjournal.com)
- **News**: Battlestate's posts on [Steam](https://store.steampowered.com/news/app/3932890)
- **Built with**: Python, Qt and PySide6 (LGPL 3), RapidFuzz, mss and PyWinRT; their licenses are in the download

Escape from Tarkov is a trademark of Battlestate Games. Exfilmark is a free fan project and isn't affiliated with or endorsed
by Battlestate Games.
