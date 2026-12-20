-- Why a version was withdrawn, shown to people who have it installed (the feed's "withdrawn" list; Sqiril switches such an app off).
ALTER TABLE versions ADD COLUMN yank_note TEXT NOT NULL DEFAULT '';
