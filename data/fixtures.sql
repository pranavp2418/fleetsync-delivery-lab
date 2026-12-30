PRAGMA foreign_keys=OFF;
CREATE TABLE station(id TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE vehicle(id TEXT PRIMARY KEY, station_id TEXT NOT NULL, charge INTEGER NOT NULL, telemetry TEXT NOT NULL, damage TEXT NOT NULL);
CREATE TABLE reservation(id TEXT PRIMARY KEY, vehicle_id TEXT NOT NULL, station_id TEXT NOT NULL, stage TEXT NOT NULL, synced INTEGER NOT NULL, identity_verified INTEGER NOT NULL, inspection_complete INTEGER NOT NULL);
INSERT INTO station VALUES ('HNL','Honolulu Hub'),('KAP','Kapolei Station'),('KAI','Kailua Station');
INSERT INTO vehicle VALUES ('V01','HNL',78,'fresh','clear'),('V02','HNL',14,'fresh','clear'),('V03','KAP',80,'stale','clear'),('V04','KAI',75,'fresh','unresolved'),('V05','INVALID',120,'fresh','clear'),('V06','HNL',80,'fresh','clear');
INSERT INTO reservation VALUES ('SQL-01','V01','HNL','Ready for pickup',1,1,1),('SQL-02','V02','HNL','Inspection complete',1,1,1),('SQL-03','V03','KAP','Inspection complete',1,1,1),('SQL-04','V04','KAI','Inspection complete',1,1,1),('SQL-05','V05','INVALID','Reserved',0,0,0),('SQL-06','V06','HNL','Ready for pickup',1,0,1),('SQL-07','V01','HNL','Reserved',0,0,0);
