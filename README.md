# utcv

An Unix time conversion CLI and TypeScript library.

## Install

```sh
npm install -g @utcvjs/utcv
```

## CLI

```sh
utcv
utcv 2026/08/08
utcv 2026-08-08
utcv "2026/08/08 12:34"
utcv "2026/08/08 12:34:56"
utcv --ms 2026/08/08
```

By default, `utcv` outputs Unix time in seconds. Use `--ms` or `--milliseconds` to output milliseconds.

Date-only input combines the provided date with the current local time at execution.

Datetime input must be quoted so it is passed as a single argument.

```sh
utcv "2026/08/08 12:34:56"
```

## API

```ts
import { utcv } from "@utcvjs/utcv";

utcv("2026/08/08");
utcv("2026/08/08 12:34:56", { unit: "milliseconds" });
```

```js
const { utcv } = require("@utcvjs/utcv");

utcv("2026-08-08");
```

```ts
type UtcvUnit = "seconds" | "milliseconds";

interface UtcvOptions {
  unit?: UtcvUnit;
  now?: Date;
}
```

## License

MIT
