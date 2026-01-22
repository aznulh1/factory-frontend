export function getShiftInfo() {
  const hour = new Date().getHours();

  if (hour >= 7 && hour < 15) return { name: 'Morning', end: 15 };
  if (hour >= 15 && hour < 23) return { name: 'Afternoon', end: 23 };
  return { name: 'Night', end: 7 };
}

export function getCurrentShift() {
  return getShiftInfo().name;
}