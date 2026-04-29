export const isOverdue = (task) => {
  if (task.status === "completed") return false;
  const now = new Date();
  const due = new Date(task.dueDate);
  due.setHours(23, 59, 59, 999);

  return due < now;
};



// Basic approach:
// const isOverdue = new Date(task.dueDate) < new Date();  // As In The Document but I found One Problem

/**
  The above direct comparison can mark tasks as overdue on the same day
  because date inputs default to midnight (00:00).
 
  So here, due date is treated as end-of-day to ensure tasks remain
  valid throughout the selected day.
 */