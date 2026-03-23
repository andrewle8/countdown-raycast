import { Icon, MenuBarExtra, launchCommand, LaunchType } from "@raycast/api";
import { useEffect, useState } from "react";
import { CountdownData, loadCountdown, parseDate, daysUntil, formatDate } from "./shared";

const LAUNCH_SET = { name: "set-countdown", type: LaunchType.UserInitiated } as const;

export default function Command() {
  const [data, setData] = useState<CountdownData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCountdown().then((d) => {
      setData(d);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) return <MenuBarExtra isLoading />;

  if (!data?.targetDate) {
    return (
      <MenuBarExtra icon={Icon.Calendar} tooltip="No countdown set">
        <MenuBarExtra.Item title="Set a countdown..." onAction={() => launchCommand(LAUNCH_SET)} />
      </MenuBarExtra>
    );
  }

  const target = parseDate(data.targetDate);
  const days = daysUntil(target);
  const formatted = formatDate(target);
  const label = data.label ? ` - ${data.label}` : "";

  let title: string;
  if (days === 0) title = `Today!${label}`;
  else if (days === 1) title = `1 day${label}`;
  else if (days < 0) title = `${Math.abs(days)}d ago${label}`;
  else title = `${days}d${label}`;

  let subtitle: string;
  if (days === 0) subtitle = formatted;
  else if (days < 0) subtitle = `since ${formatted}`;
  else subtitle = `until ${formatted}`;

  return (
    <MenuBarExtra icon={Icon.Calendar} title={title} tooltip={subtitle}>
      <MenuBarExtra.Item title={subtitle} />
      <MenuBarExtra.Separator />
      <MenuBarExtra.Item title="Change Countdown..." icon={Icon.Pencil} onAction={() => launchCommand(LAUNCH_SET)} />
    </MenuBarExtra>
  );
}
