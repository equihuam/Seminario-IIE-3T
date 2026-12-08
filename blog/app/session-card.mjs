const zone = 'America/Mexico_City';
const clock = new Intl.DateTimeFormat('es-MX', {timeZone:zone, hour:'2-digit', minute:'2-digit', hourCycle:'h23'});

export function sessionCard(session) {
  let time = Date.parse(session.starts_at);
  const blocks = session.activities.map(({minutes,text}) => {
    if (!Number.isInteger(minutes) || minutes <= 0 || !text) throw Error('Bloque de agenda incompleto');
    const from = clock.format(time);
    time += minutes * 60000;
    return from + '–' + clock.format(time) + ' · ' + text;
  });
  return {...session, kind:'session', ends_at:new Date(time).toISOString(),
    minutes:(time-Date.parse(session.starts_at))/60000,
    body:'Temas a tratar: '+session.topics+'\nDinámica o actividad prevista:\n'+blocks.join('\n')};
}

export function visibleAgenda(rows, now=Date.now()) {
  const startTime = row => {
    const start = Date.parse(row.starts_at);
    return Number.isFinite(start) ? start : Infinity;
  };
  const ordered = [...rows].sort((a,b) => startTime(a) - startTime(b));
  let expiresAt = null;
  const session = ordered.find(row => {
    if (row.kind !== 'session' || !['confirmada','reprogramada'].includes(row.status)) return false;
    const start = Date.parse(row.starts_at);
    // Supabase bulletins have no end time. Use the regular one-hour slot.
    const end = row.ends_at ? Date.parse(row.ends_at) : start + 60 * 60_000;
    if (end <= now || !(end > start)) return false;
    expiresAt = end;
    return true;
  });
  return {rows: ordered.filter(row => row.kind !== 'session' || row === session), expiresAt};
}
