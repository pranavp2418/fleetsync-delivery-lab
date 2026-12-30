import fs from 'node:fs';
import {stories,cases} from '../model.js';
const write=(path,header,records)=>fs.writeFileSync(path,[header,...records].map(a=>a.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n')+'\n');
write('data/requirements.csv',['Issue ID','Epic Name','Summary','Description','Acceptance Criteria','Priority','Issue Type'],stories.map(s=>[s.id,s.epic,s.story,s.story,s.acceptance,s.priority,'Story']));
write('data/uat-cases.csv',['Test ID','Requirement ID','Scenario','Steps','Expected Result','Status','Evidence','Owner'],cases.map(c=>[c.id,c.req,c.title,c.action,c.expected,'Not run','','Operations / QA']));
