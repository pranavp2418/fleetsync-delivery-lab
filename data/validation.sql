WITH duplicate AS (
 SELECT vehicle_id FROM reservation WHERE stage <> 'Returned' GROUP BY vehicle_id HAVING COUNT(*)>1
), base AS (
 SELECT r.*, v.charge, v.telemetry, v.damage, v.station_id AS vehicle_station, s.id AS found_station, v.id AS found_vehicle
 FROM reservation r LEFT JOIN vehicle v ON r.vehicle_id=v.id LEFT JOIN station s ON r.station_id=s.id
), checks AS (
 SELECT id AS reservation_id, vehicle_id, 'Duplicate vehicle assignment' AS finding, 'Critical' AS severity FROM base WHERE vehicle_id IN (SELECT vehicle_id FROM duplicate)
 UNION ALL SELECT id,vehicle_id,'Invalid station','High' FROM base WHERE found_station IS NULL
 UNION ALL SELECT id,vehicle_id,'Missing or mismatched vehicle','Critical' FROM base WHERE found_vehicle IS NULL OR vehicle_station<>station_id
 UNION ALL SELECT id,vehicle_id,'Invalid charge value','High' FROM base WHERE charge<0 OR charge>100
 UNION ALL SELECT id,vehicle_id,'Low charge','High' FROM base WHERE charge BETWEEN 0 AND 24
 UNION ALL SELECT id,vehicle_id,'Stale telemetry','High' FROM base WHERE telemetry<>'fresh'
 UNION ALL SELECT id,vehicle_id,'Unresolved damage','Critical' FROM base WHERE damage='unresolved'
 UNION ALL SELECT id,vehicle_id,'Lifecycle reconciliation failed','Critical' FROM base WHERE stage IN ('Ready for pickup','Active') AND (synced<>1 OR identity_verified<>1 OR inspection_complete<>1 OR charge<25 OR charge>100 OR telemetry<>'fresh' OR damage='unresolved' OR found_vehicle IS NULL)
)
SELECT * FROM checks ORDER BY reservation_id,finding;
