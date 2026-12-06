// Bitcoin Price Tomorrow: One Number, One Reason — make.fun entry.
// The call: $44,500 tomorrow. Written 2026-12-06 ~09:30 CST, BTC at ~$43,100
// (Binance 01:13 UTC $43,163.6) after the flush to $40,833 — the panic sellers
// are washed out, dip buyers defend the low, and the oversold bounce has room.
// One exact number plus one sentence of reasoning, inside the brief's ask.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Bitcoin trades at $44,500 tomorrow. The flush to $40,833 washed out the panic sellers, dip buyers are defending the low, and the oversold bounce has room to run — wrong if BTC loses $40,800 again.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one exact price plus one sentence of reasoning, UTF-8, one line.
// Revision: header wording reviewed once more before submission; entry text unchanged.
