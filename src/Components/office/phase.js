// Which part of the day it is for the visitor. Kept free of Three.js so the home page can use it.
export const PHASES = ["morning", "afternoon", "evening", "night"];

export function phaseAt(date = new Date()) {
  const h = date.getHours() + date.getMinutes() / 60;
  if (h >= 5 && h < 11.5) return "morning";
  if (h >= 11.5 && h < 16.5) return "afternoon";
  if (h >= 16.5 && h < 19.5) return "evening";
  return "night";
}
