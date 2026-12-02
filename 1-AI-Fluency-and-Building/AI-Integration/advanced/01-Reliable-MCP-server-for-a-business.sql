-- Reliable MCP server for a business
-- Validated, rate-limited and logged.
CREATE TABLE IF NOT EXISTS task (
    id          INTEGER PRIMARY KEY,
    name        TEXT NOT NULL,
    owner       TEXT,
    status      TEXT DEFAULT 'planned'
);

CREATE TABLE IF NOT EXISTS task_event (
    id          INTEGER PRIMARY KEY,
    task_id     INTEGER REFERENCES task(id),
    ts          TEXT NOT NULL,
    note        TEXT
);

INSERT INTO task (id, name, owner, status) VALUES
    (1, 'Reliable MCP server for a business – first', 'Maya', 'done'),
    (2, 'Reliable MCP server for a business – second', 'Sam', 'planned');

SELECT t.name, t.status, COUNT(e.id) AS events
FROM task t LEFT JOIN task_event e ON e.task_id = t.id
GROUP BY t.id ORDER BY t.id;
