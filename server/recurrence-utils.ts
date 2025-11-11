// Reusable recurrence utility functions for daily quests

// Calculate next occurrence based on recurrence type
export function calculateNextOccurrence(
  recurrenceType: string,
  recurrenceDay: number | null,
  timezoneOffset: number,
  fromDate: Date = new Date()
): Date {
  // Convert current UTC time to user's local time
  const userLocalTime = new Date(fromDate.getTime() - timezoneOffset * 60 * 1000);
  
  let nextOccurrence: Date;
  
  if (recurrenceType === 'daily') {
    // Next day at start of day
    nextOccurrence = new Date(userLocalTime);
    nextOccurrence.setDate(nextOccurrence.getDate() + 1);
    nextOccurrence.setHours(0, 0, 0, 0); // Start of day in user's timezone
  } else if (recurrenceType === 'weekly' && recurrenceDay !== null) {
    // Next occurrence on the specified day of week
    nextOccurrence = new Date(userLocalTime);
    const currentDay = nextOccurrence.getDay();
    let daysUntilNext = recurrenceDay - currentDay;
    if (daysUntilNext <= 0) daysUntilNext += 7; // Next week
    nextOccurrence.setDate(nextOccurrence.getDate() + daysUntilNext);
    nextOccurrence.setHours(0, 0, 0, 0); // Start of day in user's timezone
  } else if (recurrenceType === 'monthly' && recurrenceDay !== null) {
    // Next occurrence on the specified day of month
    nextOccurrence = new Date(userLocalTime);
    nextOccurrence.setMonth(nextOccurrence.getMonth() + 1);
    nextOccurrence.setDate(recurrenceDay);
    nextOccurrence.setHours(0, 0, 0, 0); // Start of day in user's timezone
    
    // Handle months with fewer days (e.g., Feb 31 → skip to next valid month)
    if (nextOccurrence.getDate() !== recurrenceDay) {
      // Invalid day for this month, skip to next month
      nextOccurrence.setMonth(nextOccurrence.getMonth() + 1);
      nextOccurrence.setDate(recurrenceDay);
      
      // If still invalid, move forward until we find a valid date
      while (nextOccurrence.getDate() !== recurrenceDay) {
        nextOccurrence.setMonth(nextOccurrence.getMonth() + 1);
        nextOccurrence.setDate(recurrenceDay);
      }
    }
  } else {
    throw new Error(`Invalid recurrence type: ${recurrenceType}`);
  }
  
  // Convert back to UTC
  const utcOccurrence = new Date(nextOccurrence.getTime() + timezoneOffset * 60 * 1000);
  return utcOccurrence;
}
