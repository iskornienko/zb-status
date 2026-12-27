export function analyze({ periods, trades }) {
  if (!Array.isArray(periods) || periods.length < 2 || !Array.isArray(trades))
    throw Error("Supply periods and trades");
  const rows = [...periods].sort((a, b) => a.time - b.time);
  const valid = (t) =>
    Number.isSafeInteger(t) && Number.isFinite(new Date(t).getTime());
  if (
    rows.some(
      (r, i) =>
        !valid(r.time) ||
        !Number.isFinite(r.close) ||
        (i && r.time === rows[i - 1].time),
    )
  )
    throw Error("Use unique millisecond times and numeric closes");
  if (
    trades.some(
      (t) =>
        !valid(t.time) ||
        !["buy", "sell"].includes(t.type) ||
        t.time < rows[0].time ||
        t.time > rows.at(-1).time,
    )
  )
    throw Error("Use buy or sell inside the session");
  return { rows, trades: [...trades].sort((a, b) => a.time - b.time) };
}
