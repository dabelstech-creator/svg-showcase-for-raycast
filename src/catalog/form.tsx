import { Action, ActionPanel, Detail, Form, Icon, Keyboard, showToast, Toast, useNavigation } from "@raycast/api";
import { useState } from "react";
import { fakeFormSvg, type FakeFocus, type FakeFormState, PLANS } from "../art";
import { expect } from "../expect";
import { mdImg } from "../svg-kit";

const FOCI: FakeFocus[] = ["name", "plan", "remember", "volume", "submit"];

function RealForm({
  initial,
  onSave,
}: {
  initial: FakeFormState;
  onSave: (next: Pick<FakeFormState, "name" | "plan" | "remember" | "volume">) => void;
}) {
  const { pop } = useNavigation();
  return (
    <Form
      actions={
        <ActionPanel>
          <Action.SubmitForm
            title="Paint onto SVG"
            onSubmit={(values: { name: string; plan: string; remember: boolean; volume: string }) => {
              const volume = Math.max(0, Math.min(100, Number(values.volume) || 0));
              onSave({
                name: values.name,
                plan: Math.max(0, PLANS.indexOf(values.plan as (typeof PLANS)[number])),
                remember: values.remember,
                volume: Number.isFinite(volume) ? volume : 0,
              });
              pop();
            }}
          />
        </ActionPanel>
      }
    >
      <Form.Description
        title="This is a real form"
        text="These Raycast fields are the only clickable controls. The SVG is just a painting of the result."
      />
      <Form.TextField id="name" title="Name" defaultValue={initial.name} />
      <Form.Dropdown id="plan" title="Plan" defaultValue={PLANS[initial.plan]}>
        {PLANS.map((p) => (
          <Form.Dropdown.Item key={p} value={p} title={p} />
        ))}
      </Form.Dropdown>
      <Form.Checkbox id="remember" label="Remember me" defaultValue={initial.remember} />
      <Form.TextField id="volume" title="Volume (0-100)" defaultValue={String(initial.volume)} />
    </Form>
  );
}

export function FormStage() {
  const { push } = useNavigation();
  const [form, setForm] = useState<FakeFormState>({
    name: "Ada Example",
    plan: 1,
    remember: true,
    volume: 64,
    focus: "name",
  });

  const activate = () => {
    setForm((s) => {
      if (s.focus === "plan") return { ...s, plan: (s.plan + 1) % PLANS.length };
      if (s.focus === "remember") return { ...s, remember: !s.remember };
      if (s.focus === "volume") return { ...s, volume: Math.min(100, s.volume + 10) };
      if (s.focus === "submit") {
        showToast({
          style: Toast.Style.Success,
          title: "Submit is paint",
          message: "Nothing was posted. Use a real Form for input.",
        });
        return s;
      }
      return s;
    });
  };

  const markdown = `# Fake Form

You cannot click a checkbox painted in a Detail SVG. Markdown images do not take clicks, a caret, or a select menu. The picture is a screenshot that we redraw when state changes.

The red ring is focus. We move it with actions, not the mouse. **Edit with Real Form** opens Raycast's real fields, then paints the result back onto the SVG. The browser catalog uses HTML controls under the same painting.

${expect(
  "A name field, three radio plans, a Remember me box, a volume slider, a red Submit. One control has a red focus ring. Actions change the drawing.",
  "Clicking the drawing does nothing. That is expected, not a bug. If actions do not update the picture, the image is cached (same as Watch).",
)}

${mdImg(fakeFormSvg(form), `form-${form.focus}-${form.plan}-${form.remember}-${form.volume}-${form.name}`, 520)}
`;

  return (
    <Detail
      markdown={markdown}
      metadata={
        <Detail.Metadata>
          <Detail.Metadata.Label title="Focus" text={form.focus} />
          <Detail.Metadata.Label title="Plan" text={PLANS[form.plan]} />
          <Detail.Metadata.Label title="Volume" text={`${form.volume}%`} />
          <Detail.Metadata.Label title="Remember" text={form.remember ? "yes" : "no"} />
        </Detail.Metadata>
      }
      actions={
        <ActionPanel>
          <Action
            title="Edit with Real Form"
            icon={Icon.Pencil}
            shortcut={Keyboard.Shortcut.Common.Open}
            onAction={() => push(<RealForm initial={form} onSave={(next) => setForm((s) => ({ ...s, ...next }))} />)}
          />
          <Action
            title="Move Focus"
            icon={Icon.ArrowDown}
            shortcut={{ macOS: { modifiers: ["cmd"], key: "j" }, Windows: { modifiers: ["ctrl"], key: "j" } }}
            onAction={() => setForm((s) => ({ ...s, focus: FOCI[(FOCI.indexOf(s.focus) + 1) % FOCI.length] }))}
          />
          <Action
            title="Activate Focused Control"
            icon={Icon.Checkmark}
            shortcut={{ macOS: { modifiers: ["cmd"], key: "return" }, Windows: { modifiers: ["ctrl"], key: "return" } }}
            onAction={activate}
          />
          <Action
            title="Volume Down"
            icon={Icon.Minus}
            onAction={() => setForm((s) => ({ ...s, volume: Math.max(0, s.volume - 10), focus: "volume" }))}
          />
        </ActionPanel>
      }
    />
  );
}
