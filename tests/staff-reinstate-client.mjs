import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const userId = 'cddd2ae0-2495-4efe-a205-f5f1f0b37aaa';
const url = 'https://test-project.supabase.co';
const window = { STAFF_SUPABASE: { url, publishableKey: 'test-key' } };
const requests = [];
let response;
vm.runInNewContext(await readFile(new URL('../dist/live.js', import.meta.url), 'utf8'), {
  window,
  sessionStorage: {
    getItem: () => JSON.stringify({
      access_token: 'test-session',
      expires_at: Math.floor(Date.now() / 1000) + 3600,
    }),
  },
  fetch: async (target, options) => {
    assert.equal(target, `${url}/functions/v1/staff-access`);
    assert.equal(options.method, 'POST');
    assert.equal(options.headers.Authorization, 'Bearer test-session');
    requests.push(JSON.parse(options.body));
    return response.clone();
  },
});

response = Response.json({ error: 'Operación desconocida.' }, { status: 400 });
await assert.rejects(() => window.Live.reinstateUser(userId), {
  status: 400, message: 'El servidor aún no admite la reintegración. Avisa al equipo de soporte.',
});
assert.deepEqual(requests.splice(0), [{ action: 'reinstate', userId }]);
await assert.rejects(() => window.Live.deactivateUser(userId), {
  status: 400, message: 'Operación desconocida.',
});

for (const [status, error] of [
  [400, 'Identificador de cuenta inválido.'],
  [403, 'Se requiere un administrador activo.'],
  [409, 'La cuenta tiene otro bloqueo de autenticación.'],
]) {
  response = Response.json({ error }, { status });
  await assert.rejects(() => window.Live.reinstateUser(userId), { status, message: error });
}

response = Response.json({ ok: true });
assert.equal((await window.Live.reinstateUser(userId)).ok, true);
console.log('OK · Reintegración: aviso ante función desactualizada, errores intactos y respuesta exitosa.');
