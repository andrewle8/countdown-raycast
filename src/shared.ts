import { LocalStorage } from "@raycast/api";

export interface CountdownData {
  label: string;
  targetDate: string; // yyyy-MM-dd
}

const STORAGE_KEY = "countdown";
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function parseDate(dateStr: string): Date {
  return new Date(dateStr + "T00:00:00");
}

export function daysUntil(target: Date): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / MS_PER_DAY);
}

export function formatDate(target: Date): string {
  return target.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function toDateStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export async function loadCountdown(): Promise<CountdownData | null> {
  const stored = await LocalStorage.getItem<string>(STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

export async function saveCountdown(data: CountdownData): Promise<void> {
  await LocalStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function clearCountdown(): Promise<void> {
  await LocalStorage.removeItem(STORAGE_KEY);
}
