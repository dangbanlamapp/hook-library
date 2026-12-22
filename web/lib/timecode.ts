// "m:ss.t" to seconds.
export function toSeconds(t: string) {
  const [m, sec] = t.split(":");
  return Number(m) * 60 + Number(sec);
}
