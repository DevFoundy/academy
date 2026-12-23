import { PGlite } from "../node_modules/@electric-sql/pglite/dist/index.js";
const db = new PGlite();
await db.exec(`
CREATE TABLE appointments (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  clinic_id int NOT NULL,
  patient_id int NOT NULL,
  starts_at timestamptz NOT NULL,
  status text NOT NULL
);
INSERT INTO appointments (clinic_id, patient_id, starts_at, status)
SELECT g % 50, g % 20000, timestamptz '2026-01-01' + (g || ' minutes')::interval,
       CASE WHEN g % 20 = 0 THEN 'cancelled' ELSE 'completed' END
FROM generate_series(1, 200000) g;
ANALYZE appointments;`);
const show = async (s) => { const r = await db.query(s); console.log("-- " + s); console.log(r.rows.map((x) => x["QUERY PLAN"]).join("\n")); };
await show("EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM appointments WHERE patient_id = 4242");
await db.exec("CREATE INDEX appointments_patient_idx ON appointments (patient_id)");
await show("EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM appointments WHERE patient_id = 4242");
await show("EXPLAIN SELECT * FROM appointments WHERE patient_id = 4242");
await show("EXPLAIN (ANALYZE) SELECT clinic_id, count(*) FROM appointments WHERE status = 'cancelled' GROUP BY clinic_id");
await db.exec("CREATE INDEX appt_clinic_start ON appointments (clinic_id, starts_at)");
await show("EXPLAIN (ANALYZE, BUFFERS) SELECT id, starts_at FROM appointments WHERE clinic_id = 7 AND starts_at >= '2026-03-01' AND starts_at < '2026-03-08' ORDER BY starts_at");
await show("EXPLAIN SELECT id FROM appointments WHERE starts_at >= '2026-03-01' AND starts_at < '2026-03-02'");
