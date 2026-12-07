import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { createSchema } from './schema.mjs';

test('daily seed count returns only first submissions and rejects unauthorized access', async () => {
  const db = new PGlite();
  try {
    const token = 'a'.repeat(64);
    const digest = createHash('sha256').update(token).digest('hex');
    const sql = await readFile(new URL('../../supabase/install-daily-seed-count.sql', import.meta.url), 'utf8');
    await createSchema(db);
    await db.exec('create role service_role');
    await db.exec(sql.replace('__TOKEN_SHA256__', digest));

    await db.exec(`
      insert into auth.users (id) values ('11111111-1111-4111-8111-111111111111');
      insert into public.seeds (id, owner_id)
      select id, '11111111-1111-4111-8111-111111111111' from (values
        ('22222222-2222-4222-8222-222222222222'::uuid),
        ('33333333-3333-4333-8333-333333333333'::uuid),
        ('44444444-4444-4444-8444-444444444444'::uuid)
      ) as fixture(id);
      insert into public.seed_versions (seed_id, version, owner_id, original, received_at)
      select s.id, v.version, s.owner_id, '{}', now() - v.age from (values
        ('22222222-2222-4222-8222-222222222222'::uuid, 1, interval '3 hours'),
        ('22222222-2222-4222-8222-222222222222'::uuid, 2, interval '30 minutes'),
        ('33333333-3333-4333-8333-333333333333'::uuid, 1, interval '30 minutes'),
        ('44444444-4444-4444-8444-444444444444'::uuid, 1, interval '1 minute')
      ) as v(id, version, age) join public.seeds s on s.id=v.id;
    `);
    await db.exec('set role anon');
    const countSince = (key, since = null) => db.query(
      'select hasta, nuevas::int from public.semillero_recuento_diario($1, $2)', [key, since]
    );
    await assert.rejects(countSince(null), /Acceso no autorizado/);
    await assert.rejects(countSince('b'.repeat(64)), /Acceso no autorizado/);
    await assert.rejects(db.exec('select * from public.seed_versions'), /permission denied/);
    const baseline = (await countSince(token)).rows[0];
    assert.equal(baseline.nuevas, 2);
    assert.equal((await countSince(token)).rows[0].nuevas, 2);
    assert.equal((await countSince(token, new Date(baseline.hasta.valueOf() - 24 * 60 * 60 * 1000))).rows[0].nuevas, 2);
    assert.equal((await countSince(token, baseline.hasta)).rows[0].nuevas, 0);
    const hourAgo = new Date(baseline.hasta.valueOf() - 55 * 60 * 1000);
    const result = (await countSince(token, hourAgo)).rows[0];
    assert.equal(result.nuevas, 1);
    assert.deepEqual(Object.keys(result).sort(), ['hasta', 'nuevas']);
    await assert.rejects(countSince(token, new Date()), /Marca temporal no válida/);

    await db.exec('reset role; set role authenticated');
    await assert.rejects(countSince(token), /permission denied/);
  } finally {
    await db.close();
  }
});
