import { Action, ActionPanel, Detail, Grid, Icon, useNavigation } from "@raycast/api";
import { patternTile } from "../art";
import { expect } from "../expect";
import { toUri } from "../svg-kit";

export function GridStage() {
  const { push } = useNavigation();
  const tiles = Array.from({ length: 12 }, (_, i) => ({ i, svg: patternTile(i + 2, 48) }));

  const markdown = `# Icon Grid

Same generated SVGs, but as grid icons, not markdown images.

${expect(
  "After you open the grid: 12 small still tiles (rings, bars, triangle, dots, cells). They must **not** pulse, shrink, or reshuffle.",
  "Empty icons or Raycast placeholders means these image links are not valid grid icons (they still may work in Detail). Tiles that scale or change means leftover animation. This catalog wants them frozen.",
)}
`;

  return (
    <Detail
      markdown={markdown}
      actions={
        <ActionPanel>
          <Action
            title="Show 12 Tiles"
            icon={Icon.AppWindowGrid3x3}
            onAction={() =>
              push(
                <Grid columns={8} inset={Grid.Inset.Small} searchBarPlaceholder="Static generated tiles">
                  {tiles.map((tile) => (
                    <Grid.Item key={tile.i} content={{ source: toUri(tile.svg) }} title={`${tile.i + 1}`} />
                  ))}
                </Grid>,
              )
            }
          />
        </ActionPanel>
      }
    />
  );
}
