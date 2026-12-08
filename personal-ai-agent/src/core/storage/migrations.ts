import type { DatabaseSync } from 'node:sqlite'

const migrations = [
  `CREATE TABLE projects (
     id TEXT PRIMARY KEY NOT NULL,
     name TEXT NOT NULL
   ) STRICT;
   CREATE TABLE workspaces (
     id TEXT PRIMARY KEY NOT NULL,
     project_id TEXT NOT NULL REFERENCES projects(id),
     root TEXT NOT NULL UNIQUE,
     last_opened INTEGER NOT NULL
   ) STRICT;
   CREATE TABLE desktop_state (
     id INTEGER PRIMARY KEY CHECK (id = 1),
     active_workspace TEXT REFERENCES workspaces(id)
   ) STRICT;
   INSERT INTO desktop_state(id) VALUES (1);
   CREATE TABLE threads (
     id TEXT PRIMARY KEY NOT NULL,
     project_id TEXT REFERENCES projects(id),
     title TEXT NOT NULL,
     purpose TEXT NOT NULL CHECK (purpose IN ('personal','professional-project')),
     created_at INTEGER NOT NULL
   ) STRICT;
   CREATE TABLE messages (
     id TEXT PRIMARY KEY NOT NULL,
     thread_id TEXT NOT NULL REFERENCES threads(id) ON DELETE CASCADE,
     position INTEGER NOT NULL CHECK (position >= 0),
     role TEXT NOT NULL CHECK (role IN ('user','assistant','tool','developer')),
     content_json TEXT NOT NULL CHECK (json_valid(content_json)),
     provider TEXT,
     model TEXT,
     created_at INTEGER NOT NULL,
     UNIQUE(thread_id, position)
   ) STRICT;`,
  `CREATE TABLE ui_preferences (
     id INTEGER PRIMARY KEY CHECK (id = 1),
     language TEXT NOT NULL CHECK (language IN ('th','en')),
     theme TEXT NOT NULL CHECK (theme IN ('dark','light','system')),
     sidebar_width INTEGER NOT NULL CHECK (sidebar_width BETWEEN 180 AND 320)
   ) STRICT;
   INSERT INTO ui_preferences VALUES (1, 'th', 'dark', 228);
   CREATE TABLE local_drafts (
     scope TEXT PRIMARY KEY NOT NULL,
     body TEXT NOT NULL
   ) STRICT;`,
  `CREATE TABLE ai_settings (
       id INTEGER PRIMARY KEY CHECK(id=1), budget INTEGER NOT NULL CHECK(budget>=0), primary_provider TEXT NOT NULL
     ) STRICT;
     INSERT INTO ai_settings VALUES (1,0,'openai-api');
     CREATE TABLE ai_models (provider TEXT NOT NULL, model TEXT NOT NULL, PRIMARY KEY(provider,model)) STRICT;
     CREATE TABLE ai_requests (
       id TEXT PRIMARY KEY NOT NULL, scope TEXT NOT NULL, provider TEXT NOT NULL, model TEXT NOT NULL,
       created_at INTEGER NOT NULL, status TEXT NOT NULL, reserved INTEGER NOT NULL,
       charged INTEGER NOT NULL, usage_json TEXT
     ) STRICT;`,
]

export function migrate(db: DatabaseSync): number {
  db.exec('PRAGMA foreign_keys = ON; BEGIN IMMEDIATE')
  try {
    const row = db.prepare('PRAGMA user_version').get()!
    const version = Number(row.user_version)
    if (version > migrations.length) {
      throw new Error('Database was created by a newer version of Personal AI Agent.')
    }
    for (const [index, sql] of migrations.entries()) {
      if (index >= version) {
        db.exec(sql)
        db.exec('PRAGMA user_version = ' + (index + 1))
      }
    }
    db.exec('COMMIT')
    return migrations.length
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}
