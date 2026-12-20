-- The editor apps planned in their own repos. Each is listed as Coming soon until its release workflow publishes a first version, which
-- turns it into a normal app (publish() sets status to 'released'). The repos may publish from now on.
INSERT INTO publishers (repo, user_id) VALUES
  ('devaraj764/sqiril-sheets', 36478023), ('devaraj764/sqiril-docs', 36478023), ('devaraj764/sqiril-slides', 36478023),
  ('devaraj764/sqiril-pdf', 36478023), ('devaraj764/sqiril-notes', 36478023);
INSERT INTO items (kind, id, repo, name, description, author, license, homepage, latest, status) VALUES
  ('app', 'sheets', 'devaraj764/sqiril-sheets', 'Sheets', 'Open and edit spreadsheets, and watch the Copilot''s changes as they happen.', 'Sqiril', 'MIT', 'https://github.com/devaraj764/sqiril-sheets', '0.0.0', 'soon'),
  ('app', 'docs', 'devaraj764/sqiril-docs', 'Docs', 'Write and edit Word documents with the Copilot, with every change shown.', 'Sqiril', 'MIT', 'https://github.com/devaraj764/sqiril-docs', '0.0.0', 'soon'),
  ('app', 'slides', 'devaraj764/sqiril-slides', 'Slides', 'Build and edit presentations, one slide at a time.', 'Sqiril', 'MIT', 'https://github.com/devaraj764/sqiril-slides', '0.0.0', 'soon'),
  ('app', 'pdf', 'devaraj764/sqiril-pdf', 'PDF', 'Read, mark up, join and split PDF files.', 'Sqiril', 'MIT', 'https://github.com/devaraj764/sqiril-pdf', '0.0.0', 'soon'),
  ('app', 'notes', 'devaraj764/sqiril-notes', 'Notes', 'Quick notes and text files the Copilot can read and add to.', 'Sqiril', 'MIT', 'https://github.com/devaraj764/sqiril-notes', '0.0.0', 'soon');
