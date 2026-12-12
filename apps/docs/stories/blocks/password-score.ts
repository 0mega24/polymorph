const CLASSES = [/[a-z]/u, /[A-Z]/u, /\d/u, /[^A-Za-z\d]/u];
const SCORES = [1, 1, 2, 3, 4] as const;

/** Demo only: use zxcvbn or the server in a real app. Scores 0 to 4 from length and character classes. */
export function passwordScore(value: string): 0 | 1 | 2 | 3 | 4 {
  if (value === "") {
    return 0;
  }
  const classes = CLASSES.filter((re) => re.test(value)).length;
  const points = Number(value.length >= 8) + Number(value.length >= 12) + Number(classes >= 3) + Number(classes >= 4);
  return SCORES[points] ?? 4;
}
