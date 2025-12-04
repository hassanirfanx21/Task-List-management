-- Run this to add the progress column to your existing tasks table

USE taskdb;

-- Add progress column if it doesn't exist
ALTER TABLE tasks ADD COLUMN progress INT DEFAULT 0;

-- View the updated table structure
DESCRIBE tasks;

-- Optional: Set all existing tasks to 0% progress
UPDATE tasks SET progress = 0 WHERE progress IS NULL;
