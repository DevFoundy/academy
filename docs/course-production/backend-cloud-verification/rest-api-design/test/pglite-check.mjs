const { PGlite } = await import("@electric-sql/pglite");
const db = new PGlite();
await db.exec(`CREATE TABLE events (id int PRIMARY KEY, starts_at text);
INSERT INTO events VALUES (1,'a'),(2,'b'),(3,'b'),(4,'c');
CREATE TABLE k (u text, k text, PRIMARY KEY (u,k));`);
console.log((await db.query(`SELECT id FROM events WHERE (starts_at, id) > ('b', 2) ORDER BY starts_at, id`)).rows);
console.log((await db.query(`INSERT INTO k VALUES ('a','1') ON CONFLICT DO NOTHING`)).affectedRows);
console.log((await db.query(`INSERT INTO k VALUES ('a','1') ON CONFLICT DO NOTHING`)).affectedRows);
