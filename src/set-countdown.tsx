import { Form, ActionPanel, Action, showToast, Toast, popToRoot } from "@raycast/api";
import { useEffect, useState } from "react";
import { loadCountdown, saveCountdown, clearCountdown, parseDate, toDateStr } from "./shared";

export default function Command() {
  const [label, setLabel] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCountdown().then((data) => {
      if (data) {
        setLabel(data.label);
        if (data.targetDate) setDate(parseDate(data.targetDate));
      }
      setIsLoading(false);
    });
  }, []);

  if (isLoading) return <Form isLoading />;

  return (
    <Form
      actions={
        <ActionPanel>
          <Action.SubmitForm
            title="Save Countdown"
            onSubmit={async (values: { label: string; date: Date }) => {
              await saveCountdown({ label: values.label, targetDate: toDateStr(values.date) });
              await showToast({ style: Toast.Style.Success, title: "Countdown saved" });
              popToRoot();
            }}
          />
          <Action
            title="Clear Countdown"
            style={Action.Style.Destructive}
            onAction={async () => {
              await clearCountdown();
              await showToast({ style: Toast.Style.Success, title: "Countdown cleared" });
              popToRoot();
            }}
          />
        </ActionPanel>
      }
    >
      <Form.TextField id="label" title="Label" placeholder="e.g., Vacation" value={label} onChange={setLabel} />
      <Form.DatePicker id="date" title="Target Date" value={date} onChange={setDate} type={Form.DatePicker.Type.Date} />
    </Form>
  );
}
