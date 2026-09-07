import { Action, ActionPanel, Icon, Keyboard, useNavigation } from "@raycast/api";
import { useFetch } from "@raycast/utils";
import { useEffect, useState, type ReactNode } from "react";
import { generateTestPng } from "./generate-png";
import { PickImageForm, type EmbeddedImage } from "./limits";
import { stockPhotoUrl } from "./scenes";

export const FALLBACK_PHOTO = `data:image/png;base64,${generateTestPng(3, 96).toString("base64")}`;

export function useSecond() {
  const [now, setNow] = useState(() => new Date());
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date());
      setTick((n) => n + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return { now, tick };
}

export function usePhoto(index: number) {
  const { isLoading, data, error } = useFetch<string>(stockPhotoUrl(index), {
    headers: { Accept: "image/jpeg,image/png,image/*", "User-Agent": "testsvg-raycast/1.0" },
    keepPreviousData: true,
    parseResponse: async (response: Response) => {
      const mime = response.headers.get("content-type")?.split(";")[0] || "image/jpeg";
      if (!mime.startsWith("image/")) throw new Error(`Not an image (${mime})`);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (bytes.length < 32) throw new Error("Empty image");
      return `data:${mime};base64,${bytes.toString("base64")}`;
    },
  });
  return { isLoading, photo: data, error: error?.message };
}

export function photoActions(
  index: number,
  setIndex: (n: number) => void,
  setOverride: (uri?: string) => void,
  push: (node: ReactNode) => void,
) {
  return (
    <ActionPanel>
      <Action
        title="Next Photo"
        icon={Icon.Forward}
        shortcut={Keyboard.Shortcut.Common.New}
        onAction={() => {
          setOverride(undefined);
          setIndex(index + 1);
        }}
      />
      <Action
        title="Drop Your Own Image"
        icon={Icon.Folder}
        shortcut={Keyboard.Shortcut.Common.Open}
        onAction={() =>
          push(
            <PickImageForm
              onPick={(image: EmbeddedImage) => {
                setOverride(`data:${image.mime};base64,${image.b64}`);
              }}
            />,
          )
        }
      />
    </ActionPanel>
  );
}
