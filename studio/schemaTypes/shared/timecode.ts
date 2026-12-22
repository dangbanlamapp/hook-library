// Times are written m:ss.t, for example 0:01.2.
export function checkTimecode(value: string | undefined) {
  return !value || /^\d:[0-5]\d\.\d$/.test(value) || "Write the time as m:ss.t, for example 0:01.2";
}
