# zpath

A [Raycast](https://raycast.com) extension to quickly search and paste paths from your [zoxide](https://github.com/ajeetdsouza/zoxide) database.

## Features

- Search your zoxide directory history from Raycast
- Paste or copy paths with a keystroke
- Paths sorted by zoxide's frecency score
- Configurable base path to scope searches (e.g. `~/Projects`)

## Install

1. Install [zoxide](https://github.com/ajeetdsouza/zoxide) if you haven't already
2. Clone this repo and import it as a Raycast extension:

```sh
git clone https://github.com/Thomas-Vos00/raycast-zpath.git
cd raycast-zpath
npm install
npm run dev
```

## Preferences

| Preference | Description | Default |
|---|---|---|
| Base Path | Default search path, pre-filled on launch | — |
| Zoxide Binary Path | Path to the zoxide binary | `/opt/homebrew/bin/zoxide` |

## Actions

| Action | Shortcut | Description |
|---|---|---|
| Paste Path | `Enter` | Paste the `~/`-shortened path |
| Copy Path | `⌘ + ⇧ + C` | Copy the `~/`-shortened path |
| Paste Full Path | `⌘ + F` | Paste the full absolute path |

## License

MIT
