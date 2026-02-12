/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Base Path - Default search path. Pre-filled in the search bar on launch; remove with backspace to search globally. */
  "basePath"?: string,
  /** Zoxide Binary Path - Path to the zoxide binary */
  "zoxideBinaryPath": string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `search-paths` command */
  export type SearchPaths = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `search-paths` command */
  export type SearchPaths = {}
}

