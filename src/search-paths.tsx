import { ActionPanel, Action, List, Icon, Clipboard, closeMainWindow, popToRoot, getPreferenceValues } from "@raycast/api";
import { useMemo, useState } from "react";
import { execSync } from "child_process";

interface Preferences {
  zoxideBinaryPath: string;
  basePath: string;
}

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

export default function Command() {
  const { zoxideBinaryPath, basePath } = getPreferenceValues<Preferences>();
  const paths = useMemo(() => getZoxidePaths(zoxideBinaryPath), []);

  const baseLabel = basePath ? basePath.split("/").pop() || "" : "";
  const [searchText, setSearchText] = useState(baseLabel);

  const filteredPaths = useMemo(() => {
    if (!searchText) return paths;
    const query = searchText.toLowerCase();
    return paths.filter((p) => shortenHome(p).toLowerCase().includes(query));
  }, [paths, searchText]);

  return (
    <List
      filtering={false}
      searchText={searchText}
      onSearchTextChange={setSearchText}
      searchBarPlaceholder="Search paths..."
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
