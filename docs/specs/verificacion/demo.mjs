/* Prueba de aceptación del adaptador local con un reloj controlado. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { webcrypto } from 'node:crypto';
import vm from 'node:vm';

function memoryStore() {
  const items = new Map();
  return { getItem: key => items.get(key) ?? null, setItem: (key, value) => items.set(key, String(value)) };
}

let wallClock = Date.UTC(2027, 1, 19, 19);
class TestDate extends Date {
  static now() { return wallClock; }
}
const browser = vm.createContext({
  Date: TestDate, crypto: webcrypto, TextEncoder,
  localStorage: memoryStore(), sessionStorage: memoryStore()
});
const script = readFileSync(new URL('../../../tests/fixtures/demo.js', import.meta.url), 'utf8');
const demo = vm.runInContext(script + '\nDemo', browser);
const future = minutes => new Date(demo.now().getTime() + minutes * 60000).toISOString();
const admin = await demo.session();
assert.equal(admin.role, 'admin');

const initial = await demo.load();
const students = initial.users.filter(user => user.role === 'student');
const [ana, leo, third] = students;
const place = initial.places[0];
await demo.savePlace({ id:place.id, name:'Salón Azul · acceso sur' });
const scenario = {
  title:'Ordenar credenciales de mentoría', description:'Separar por equipo.',
  placeId:place.id, due:future(10), assignees:[ana.id,leo.id],
  steps:['Contar credenciales','Ordenar por equipo'], notes:'Mantener los pases de facilitadores aparte.'
};
await demo.createTask(scenario);
await demo.createTask({ ...scenario, title:'Entregar el atril', assignees:[], notes:'' });
const all = await demo.load();
const task = all.tasks.find(item => item.title === scenario.title);
assert.equal(all.places.find(p => p.id === place.id).name, 'Salón Azul · acceso sur');
assert.equal(task.assignees.length, 2);
assert.equal(task.notes, scenario.notes);
assert.equal(all.tasks.find(t => t.title === 'Entregar el atril').assignees.length, 0);
console.log('01 · Lugar editable y tareas con dos o cero responsables guardadas.');

const { password } = await demo.createUser({ name:'Staff de prueba', email:'staff-test@example.org' });
await demo.logout();
const newStudent = await demo.login('staff-test@example.org', password);
assert.equal(newStudent.mustChange, true);
assert.throws(() => demo.load());
await demo.changePassword('Ensayo-personal-2027');
await demo.logout();
await assert.rejects(demo.login('staff-test@example.org', password));
await demo.login('staff-test@example.org', 'Ensayo-personal-2027');
assert.equal((await demo.load()).tasks.length, 0);
await demo.logout();
await demo.login(third.email, 'Staff!2027-Demo');
assert.equal((await demo.load()).tasks.some(t => t.id === task.id), false);
assert.throws(() => demo.openTask(task.id));
console.log('04 · Cambio de clave obligatorio y aislamiento de asignaciones en el adaptador local.');

await demo.logout();
await demo.login(ana.email, 'Staff!2027-Demo');
await demo.openTask(task.id);
await demo.toggleStep(task.id,task.steps[1].id,true);
assert.throws(() => demo.completeTask(task.id));
await demo.logout();
await demo.login(leo.email, 'Staff!2027-Demo');
await demo.openTask(task.id);
const visible = (await demo.load()).tasks.find(t => t.id === task.id);
assert.equal(visible.steps[1].done, true);
await demo.observeTask(task.id, 'Quedan diez pases de reserva.');
wallClock += 10 * 60000 + 1000;
await demo.toggleStep(task.id,task.steps[0].id,true);
await demo.completeTask(task.id);
assert.throws(() => demo.completeTask(task.id));
await demo.logout();
await demo.login(ana.email, 'Staff!2027-Demo');
const finished = (await demo.load()).tasks.find(t => t.id === task.id);
assert.ok(new Date(finished.completedAt) > new Date(finished.due));
assert.throws(() => demo.openTask(task.id));
console.log('02 · Avance compartido, cierre tardío desde la ficha abierta y bloqueo de confirmación duplicada.');

await demo.logout();
await demo.login(admin.email, 'Turno!2027-Demo');
const total = (await demo.load()).tasks.filter(t => t.completedAt).length;
assert.equal(total, initial.tasks.filter(t => t.completedAt).length + 1);
await demo.createTask({ ...scenario, title:'Control del límite horario', due:future(1) });
const limitTask = (await demo.load()).tasks.find(t => t.title === 'Control del límite horario');
await demo.logout();
await demo.login(ana.email, 'Staff!2027-Demo');
wallClock += 60000;
assert.throws(() => demo.openTask(limitTask.id));
await demo.logout();
await demo.login(admin.email, 'Turno!2027-Demo');
await demo.createTask({ ...scenario, title:'Salir antes del límite', due:future(1) });
const closed = (await demo.load()).tasks.find(t => t.title === 'Salir antes del límite');
await demo.logout();
await demo.login(ana.email,'Staff!2027-Demo');
await demo.openTask(closed.id);
await demo.closeTask();
wallClock += 60000;
assert.throws(() => demo.openTask(closed.id));
assert.throws(() => demo.toggleStep(closed.id,closed.steps[0].id,true));
console.log('03 · El cierre suma una tarea. Abrir una tarea pendiente en el instante exacto del límite se rechaza.');
