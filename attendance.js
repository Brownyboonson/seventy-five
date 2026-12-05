// 75% attendance, in whole classes. The college rule is 3/4, so the
// arithmetic stays in integers and does not drift.

export function plan(conducted, attended) {
  if (!Number.isInteger(conducted) || !Number.isInteger(attended)) {
    return { status: "invalid" }
  }
  if (conducted < 0 || attended < 0 || attended > conducted) {
    return { status: "invalid" }
  }
  if (conducted === 0) {
    return { status: "empty", rate: null, canMiss: 0, mustAttend: 0 }
  }

  const rate = attended / conducted
  const above = 4 * attended - 3 * conducted
  if (above >= 0) {
    return {
      status: "safe",
      rate,
      canMiss: Math.floor(above / 3),
      mustAttend: 0,
    }
  }
  return {
    status: "short",
    rate,
    canMiss: 0,
    mustAttend: -above,
  }
}
