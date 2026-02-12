import { ActionPanel, Action, List, Icon, Clipboard, closeMainWindow, popToRoot, getPreferenceValues } from "@raycast/api";
import { useMemo, useState } from "react";
import { execSync } from "child_process";

interface Preferences {
  zoxideBinaryPath: string;
  basePaths: string;
  defaultBasePath: string;
}

const GLOBAL = "global";

function getZoxidePaths(zoxideBinaryPath: string): string[] {
  try {
    const output = execSync(`${zoxideBinaryPath} query -l -s`, { encoding: "utf-8" });
    return output
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((line) => line.replace(/^\s*[\d.]+\s+/, ""));
  } catch {
    return [];
  }
}

function shortenHome(path: string): string {
  const home = process.env.HOME ?? "";
  return path.startsWith(home) ? path.replace(home, "~") : path;
}

function expandHome(path: string): string {
  const home = process.env.HOME ?? "";
  return path.startsWith("~") ? path.replace("~", home) : path;
}

function parseBasePaths(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean)
    .map(expandHome);
}

function resolveDefault(defaultRaw: string, basePaths: string[]): string {
  if (!defaultRaw) return GLOBAL;
  const expanded = expandHome(defaultRaw.trim());
  return basePaths.includes(expanded) ? expanded : GLOBAL;
}

export default function Command() {
  const { zoxideBinaryPath, basePaths: basePathsRaw, defaultBasePath: defaultRaw } = getPreferenceValues<Preferences>();
  const paths = useMemo(() => getZoxidePaths(zoxideBinaryPath), []);
  const basePaths = useMemo(() => parseBasePaths(basePathsRaw), [basePathsRaw]);
  const defaultBase = useMemo(() => resolveDefault(defaultRaw, basePaths), [defaultRaw, basePaths]);

  const [selectedBase, setSelectedBase] = useState(defaultBase);
  const [searchText, setSearchText] = useState("");

  const filteredPaths = useMemo(() => {
    let result = paths;
    if (selectedBase !== GLOBAL) {
      result = result.filter((p) => p.startsWith(selectedBase));
    }
    if (searchText) {
      const query = searchText.toLowerCase();
      result = result.filter((p) => shortenHome(p).toLowerCase().includes(query));
    }
    return result;
  }, [paths, selectedBase, searchText]);

  return (
    <List
      filtering={false}
      searchText={searchText}
      onSearchTextChange={setSearchText}
      searchBarPlaceholder="Search paths..."
      searchBarAccessory={
        basePaths.length > 0 ? (
          <List.Dropdown tooltip="Base Path" value={selectedBase} onChange={setSelectedBase}>
            <List.Dropdown.Item title="Global" value={GLOBAL} icon={Icon.Globe} />
            {basePaths.map((bp) => (
              <List.Dropdown.Item
                key={bp}
                title={bp.split("/").pop() || bp}
                value={bp}
                icon={Icon.Folder}
              />
            ))}
          </List.Dropdown>
        ) : undefined
      }
    >
      {filteredPaths.map((fullPath) => {
        const folderName = fullPath.split("/").pop() || fullPath;
        const display = shortenHome(fullPath);

        return (
          <List.Item
            key={fullPath}
            title={folderName}
            subtitle={display}
            icon={Icon.Folder}
            actions={
              <ActionPanel>
                <Action
                  title="Paste Path"
                  icon={Icon.Clipboard}
                  onAction={async () => {
                    await Clipboard.paste(display);
                    await popToRoot();
                    await closeMainWindow();
                  }}
                />
                <Action
                  title="Copy Path"
                  icon={Icon.CopyClipboard}
                  onAction={async () => {
                    await Clipboard.copy(display);
                    await popToRoot();
                    await closeMainWindow();
                  }}
                />
                <Action
                  title="Paste Full Path"
                  icon={Icon.Clipboard}
                  shortcut={{ modifiers: ["cmd"], key: "f" }}
                  onAction={async () => {
                    await Clipboard.paste(fullPath);
                    await popToRoot();
                    await closeMainWindow();
                  }}
                />
              </ActionPanel>
            }
          />
        );
      })}
    </List>
  );
}
