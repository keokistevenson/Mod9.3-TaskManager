# Reflection Questions
## How did you ensure unique keys for your list items?
I assumed db based keys. I don't think any natural keys exist for tasks.

## What considerations did you make when implementing the filtering functionality?

I made sure the filters were optional, so selecting "All Statuses" or "All Priorities" would not remove tasks by mistake. 

I used separate checks for status and priority so the task must pass both filters before being shown.

## How did you handle state updates for task status changes?

I handled updatesto task status  by storing the tasks in state and passing a  callback to the TaskItem. When a status changes, i used map to update only the matching task while leaving the rest.

## What challenges did you face when implementing conditional rendering?
For conditional rendering, the main challenge was making sure the filter logic did not hide tasks when no filter was selected.