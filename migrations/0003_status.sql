-- An item can be listed before it is released ("soon": no versions yet, shown as Coming soon), and an app can be a tool pack: tools for the
-- Copilot with no screen of its own, which Sqiril lists with the MCP servers instead of with the apps.
ALTER TABLE items ADD COLUMN status TEXT NOT NULL DEFAULT 'released' CHECK (status IN ('released', 'soon'));
ALTER TABLE items ADD COLUMN tools_only INTEGER NOT NULL DEFAULT 0;
UPDATE items SET tools_only = 1 WHERE kind = 'app' AND id = 'file-tools';
