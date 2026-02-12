/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Base Paths - Comma-separated list of base paths for the dropdown filter (e.g. ~/Projects, ~/Work) */
  "basePaths"?: string,
  /** Default Base Path - Base path selected by default on launch. Must match one of the base paths above. Leave empty for Global. */
  "defaultBasePath"?: string,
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

