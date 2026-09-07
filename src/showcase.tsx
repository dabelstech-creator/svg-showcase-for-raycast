import { Action, ActionPanel, Icon, List, useNavigation } from "@raycast/api";
import { listGlyph } from "./art";
import { catalog } from "./catalog";
import { toUri } from "./svg-kit";

function icon(kind: Parameters<typeof listGlyph>[0]) {
  return { source: toUri(listGlyph(kind)) };
}

const sections = [...new Set(catalog.map((item) => item.section))];

export default function Command() {
  const { push } = useNavigation();

  return (
    <List searchBarPlaceholder="Letters, colors, watch, graphs...">
      {sections.map((section) => (
        <List.Section key={section} title={section}>
          {catalog
            .filter((item) => item.section === section)
            .map((item) => (
              <List.Item
                key={item.title}
                icon={icon(item.glyph)}
                title={item.title}
                subtitle={item.subtitle}
                accessories={item.tag ? [{ tag: item.tag }] : undefined}
                actions={
                  <ActionPanel>
                    <Action title={item.actionTitle} icon={Icon.ArrowRight} onAction={() => push(<item.Stage />)} />
                  </ActionPanel>
                }
              />
            ))}
        </List.Section>
      ))}
    </List>
  );
}
