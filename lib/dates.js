/**
 * Start of the "study day" containing `date`, for a day that begins at
 * `dayStartHour` instead of midnight. With dayStartHour = 4, 1:30 AM still
 * belongs to the previous study day.
 */
export function startOfStudyDay(date = new Date(), dayStartHour = 0) {
  const shifted = new Date(date.getTime() - dayStartHour * 3600000);

  shifted.setHours(0, 0, 0, 0);
  shifted.setHours(dayStartHour, 0, 0, 0);

  return shifted;
}
