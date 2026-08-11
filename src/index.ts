export type UtcvUnit = "seconds" | "milliseconds";

export interface UtcvOptions {
  unit?: UtcvUnit;
  now?: Date;
}

interface ParsedInput {
  year: number;
  month: number;
  day: number;
  hour?: number;
  minute?: number;
  second?: number;
}

const DATE_RE = /^(\d{4})([/-])(\d{1,2})\2(\d{1,2})$/;
const DATETIME_RE = /^(\d{4})([/-])(\d{1,2})\2(\d{1,2})\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/;

export function utcv(input?: string, options: UtcvOptions = {}): number {
  const now = options.now ?? new Date();
  const date = input === undefined || input === "" ? now : createDate(input, now);
  const milliseconds = date.getTime();

  if (Number.isNaN(milliseconds)) {
    throw new Error("Invalid date");
  }

  return options.unit === "milliseconds" ? milliseconds : Math.floor(milliseconds / 1000);
}

function createDate(input: string, now: Date): Date {
  const parsed = parseInput(input);
  const hour = parsed.hour ?? now.getHours();
  const minute = parsed.minute ?? now.getMinutes();
  const second = parsed.second ?? now.getSeconds();
  const millisecond = parsed.hour === undefined ? now.getMilliseconds() : 0;
  const date = new Date(
    parsed.year,
    parsed.month - 1,
    parsed.day,
    hour,
    minute,
    second,
    millisecond,
  );

  if (
    date.getFullYear() !== parsed.year ||
    date.getMonth() !== parsed.month - 1 ||
    date.getDate() !== parsed.day ||
    date.getHours() !== hour ||
    date.getMinutes() !== minute ||
    date.getSeconds() !== second
  ) {
    throw new Error(`Invalid date: ${input}`);
  }

  return date;
}

function parseInput(input: string): ParsedInput {
  const value = input.trim();
  const datetime = DATETIME_RE.exec(value);

  if (datetime) {
    const [, year, , month, day, hour, minute, second = "0"] = datetime;
    const parsed = {
      year: toInt(year),
      month: toInt(month),
      day: toInt(day),
      hour: toInt(hour),
      minute: toInt(minute),
      second: toInt(second),
    };

    validateTime(parsed.hour, parsed.minute, parsed.second, input);
    return parsed;
  }

  const date = DATE_RE.exec(value);

  if (date) {
    const [, year, , month, day] = date;
    return {
      year: toInt(year),
      month: toInt(month),
      day: toInt(day),
    };
  }

  throw new Error(`Invalid date: expected YYYY/MM/DD or YYYY-MM-DD`);
}

function validateTime(hour: number, minute: number, second: number, input: string): void {
  if (hour > 23 || minute > 59 || second > 59) {
    throw new Error(`Invalid time: ${input}`);
  }
}

function toInt(value: string): number {
  return Number.parseInt(value, 10);
}
