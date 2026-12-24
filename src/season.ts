/** True from December 1 to January 31, in the time zone of `date`'s runtime. */
export function isWinterSeason(date: Date): boolean {
  const month = date.getMonth(); // Zero-based: 11 is December, 0 is January.
  return month === 11 || month === 0;
}
