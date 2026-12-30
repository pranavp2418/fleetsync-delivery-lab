import csv, pathlib, sqlite3
root=pathlib.Path(__file__).resolve().parents[1]
db=sqlite3.connect(':memory:')
db.executescript((root/'data/fixtures.sql').read_text())
rows=db.execute((root/'data/validation.sql').read_text()).fetchall()
expected={('SQL-01','V01','Duplicate vehicle assignment','Critical'),('SQL-07','V01','Duplicate vehicle assignment','Critical'),('SQL-02','V02','Low charge','High'),('SQL-03','V03','Stale telemetry','High'),('SQL-04','V04','Unresolved damage','Critical'),('SQL-05','V05','Invalid station','High'),('SQL-05','V05','Invalid charge value','High'),('SQL-06','V06','Lifecycle reconciliation failed','Critical')}
assert set(rows)==expected,(rows,expected)
with (root/'data/sql-results.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['reservation_id','vehicle_id','finding','severity']);w.writerows(rows)
print(f'SQL validation: {len(rows)} expected findings, all reconciled.')
