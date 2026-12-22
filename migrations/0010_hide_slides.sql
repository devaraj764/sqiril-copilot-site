-- Slides is taken off the apps list for now: not listed, not offered for .pptx files, no download. Its versions stay, and people who have it
-- keep it. To bring it back: UPDATE items SET listed = 1 WHERE kind = 'app' AND id = 'slides';
UPDATE items SET listed = 0 WHERE kind = 'app' AND id = 'slides';
