-- Which kinds of file an app opens in its own screen ("Open in <app>" on Sqiril's Files page, and "Install <app> to edit" when it is not installed yet).
-- A space-separated list of extensions, like ".xlsx .xlsm". An app's release says it from now on (its entry's "opens"); these rows are the ones released before.
ALTER TABLE items ADD COLUMN opens TEXT NOT NULL DEFAULT '';
UPDATE items SET opens = '.xlsx .xlsm' WHERE kind = 'app' AND id = 'sheets';
UPDATE items SET opens = '.docx' WHERE kind = 'app' AND id = 'docs';
UPDATE items SET opens = '.pdf' WHERE kind = 'app' AND id = 'pdf';
UPDATE items SET opens = '.pptx' WHERE kind = 'app' AND id = 'slides';
UPDATE items SET opens = '.md .markdown .txt' WHERE kind = 'app' AND id = 'notes';
