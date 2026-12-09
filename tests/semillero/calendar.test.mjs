import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {calendarText} from '../../blog/app/calendar.mjs';
import {sessionCard,visibleAgenda} from '../../blog/app/session-card.mjs';

const dir = new URL('../../blog/app/', import.meta.url);
const rows = JSON.parse(await readFile(new URL('encuentros.json',dir),'utf8'));
const row = rows.find(s=>s.id==='2026-11-18-integridad');

test('la suscripción publicada contiene las fichas y comparte su UID con la cita suelta',async()=>{
  const expected = rows.filter(s=>['confirmada','reprogramada','cancelada'].includes(s.status)).map(sessionCard);
  const published = await readFile(new URL('agenda.ics',dir),'utf8');
  assert.equal(published.replace(/\r?\n/g,'\r\n'),calendarText(expected));
  const single = calendarText([sessionCard(row)]);
  assert.ok(published.includes(single.match(/UID:[^\r\n]+/)[0]));
  assert.match(single,/DTSTART:20261118T200000Z/);
  assert.match(single,/DTEND:20261118T210000Z/);
  assert.ok(single.split('\r\n').every(line=>Buffer.byteLength(line)<=75));
});

test('reprogramar y cancelar conserva la identidad y comunica las revisiones',()=>{
  const changed={...row, starts_at:'2026-11-20T15:30:00-06:00',sequence:1,status:'reprogramada'};
  const updated=calendarText([sessionCard(changed)]);
  assert.match(updated,/DTSTART:20261120T213000Z/);
  const cancelled=calendarText([sessionCard({...changed,status:'cancelada',sequence:2})]);
  assert.match(cancelled,/STATUS:CANCELLED/);
  assert.match(cancelled,/SEQUENCE:2/);
  assert.equal(cancelled.match(/UID:[^\r\n]+/)[0],updated.match(/UID:[^\r\n]+/)[0]);
});

test('la revisión posterior a clase incorpora la descarga pública a la misma cita',()=>{
  const {presentation, ...announcement}=row;
  const before=calendarText([sessionCard(announcement)]);
  const after=calendarText([sessionCard({...announcement,presentation,sequence:row.sequence+1})])
    .replace(/\r\n /g,'');
  assert.doesNotMatch(before,/\.pptx/);
  assert.match(after,/Presentación: https:\/\/seminario-iie\.netlify\.app\/presentaciones\/[^\r\n]+\.pptx/);
  assert.equal(after.match(/UID:[^\r\n]+/)[0],before.match(/UID:[^\r\n]+/)[0]);
});

test('la pantalla conserva la sesión en curso o la próxima y deja el historial en iCalendar',()=>{
  const times = ['2026-12-04','2026-12-11','2026-12-18'];
  const [past,current,next] = times.map(day=>sessionCard({...row,id:day,starts_at:`${day}T14:00:00-06:00`}));
  const task={kind:'task',title:'Preparar material'};
  const events=[next,task,past,current];
  const viewAt=iso=>visibleAgenda(events,Date.parse(iso));

  assert.deepEqual(viewAt('2026-12-11T19:59:00Z'),{rows:[current,task],expiresAt:Date.parse(current.ends_at)});
  assert.deepEqual(viewAt('2026-12-11T20:30:00Z').rows,[current,task]);
  assert.deepEqual(viewAt('2026-12-11T21:00:00Z').rows,[next,task]);
  assert.deepEqual(viewAt('2026-12-18T21:00:00Z'),{rows:[task],expiresAt:null});
  assert.match(calendarText([past,current,next]),/UID:2026-12-04@seminario-iie/);
  assert.deepEqual(events,[next,task,past,current]);
});

test('la sesión visible excluye cancelaciones y fechas pendientes e incluye avisos reprogramados',()=>{
  const starts_at='2026-12-11T20:00:00Z';
  const base={kind:'session',starts_at,status:'confirmada'};
  const cancelled={...base,status:'cancelada'};
  const tentative={...base,status:'por confirmar'};
  const undated={...base,starts_at:null};
  const rescheduled={...base,status:'reprogramada'};
  const events=[cancelled,tentative,undated,rescheduled];
  assert.deepEqual(visibleAgenda(events,Date.parse('2026-12-11T20:30:00Z')),
                   {rows:[rescheduled],expiresAt:Date.parse('2026-12-11T21:00:00Z')});
  assert.deepEqual(visibleAgenda(events,Date.parse('2026-12-11T21:00:00Z')),
                   {rows:[],expiresAt:null});
});
