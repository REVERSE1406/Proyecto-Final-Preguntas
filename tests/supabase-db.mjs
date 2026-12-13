// Prueba en PostgreSQL/WASM. El esquema auth mínimo representa las identidades de prueba.
import {PGlite} from '@electric-sql/pglite';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {stripTypeScriptTypes} from 'node:module';
import {runInNewContext} from 'node:vm';

const db=new PGlite();
const query=async(sql,args=[])=>(await db.query(sql,args)).rows;
const value=async(sql,args=[])=>Object.values((await query(sql,args))[0])[0];
await db.exec(`
create schema auth;
create role anon; create role authenticated; create role service_role;
create table auth.users(id uuid primary key,email text unique,raw_app_meta_data jsonb,banned_until timestamptz);
create table auth.sessions(id uuid primary key,user_id uuid,created_at timestamptz default now());
create table auth.refresh_tokens(token text primary key,session_id uuid references auth.sessions(id) on delete cascade);
create function auth.uid() returns uuid language sql stable as $$select current_setting('test.uid',true)::uuid$$;
create function auth.jwt() returns jsonb language sql stable as $$select jsonb_build_object('session_id',current_setting('test.sid',true))$$;
grant usage on schema auth to authenticated;
`);
await db.exec(await readFile(new URL('../supabase/migrations/202612020001_staff.sql',import.meta.url),'utf8'));
const persons={};
for (const [name,role,change] of [['Nora','admin',false],['Ana','student',false],['Leo','student',false],['Mia','student',false],['Paz','student',true],['Sol','viewer',false]]) {
 const id=randomUUID(),sid=randomUUID();
 await query('insert into auth.users(id,email,raw_app_meta_data) values($1,$2,$3)',[id,name+'@ejemplo.ec',JSON.stringify({staff_role:role,must_change:change,staff_name:name})]);
 await query('insert into auth.sessions(id,user_id) values($1,$2)',[sid,id]);
 persons[name]={id,sid};
}
await db.exec(await readFile(new URL('../supabase/migrations/202612110001_staff_deactivation.sql',import.meta.url),'utf8'));
await db.exec(await readFile(new URL('../supabase/migrations/20261213231830_staff_reinstatement.sql',import.meta.url),'utf8'));
async function as(name,sid=persons[name].sid) {
 await db.exec('reset role');
 await query("select set_config('test.uid',$1,false),set_config('test.sid',$2,false)",[persons[name].id,sid]);
 await db.exec('set role authenticated');
}
await as('Nora');
const place=await value('select id from public.staff_places limit 1');
const t=await value('select public.staff_create($1,$2,$3,now()+interval \'1 hour\',$4,$5,$6)',[
 'Preparar acreditaciones','Preparar la mesa',place,'Traer cinta',['Verificar credenciales','Preparar cintas'],[persons.Ana.id,persons.Leo.id]]);
await as('Paz'); assert.equal(await value('select count(*)::int from public.staff_tasks'),0);
await assert.rejects(()=>query('select public.staff_assert_admin()'));
await as('Mia'); assert.equal(await value('select count(*)::int from public.staff_tasks'),0);
await assert.rejects(()=>query('select public.staff_open($1)',[t]));
await as('Ana'); assert.equal(await value('select count(*)::int from public.staff_tasks'),1);
await assert.rejects(()=>query("update public.staff_profiles set role='admin'"));
await assert.rejects(()=>query("select public.staff_place(null,'Lugar nuevo')"));
const a=await value('select public.staff_open($1)',[t]);
const [first,second]=await query('select id from public.staff_steps order by position');
await query('select public.staff_step($1,$2,$3,true)',[t,a,first.id]);
await as('Leo');
assert.equal(await value('select done from public.staff_steps where id=$1',[first.id]),true);
await assert.rejects(()=>query('select public.staff_step($1,$2,$3,true)',[t,a,second.id]));
const b=await value('select public.staff_open($1)',[t]);
await query('select public.staff_close($1,$2)',[t,b]);
await assert.rejects(()=>query('select public.staff_step($1,$2,$3,true)',[t,b,second.id]));
await db.exec('reset role'); await query("update public.staff_tasks set due=now() where id=$1",[t]);
await as('Leo'); await assert.rejects(()=>query('select public.staff_open($1)',[t]));
await as('Ana'); await assert.rejects(()=>query('select public.staff_complete($1,$2)',[t,a]));
await query('select public.staff_observe($1,$2,$3)',[t,a,'La mesa está lista.']);
await query('select public.staff_step($1,$2,$3,true)',[t,a,second.id]);
await query('select public.staff_complete($1,$2)',[t,a]);
await assert.rejects(()=>query('select public.staff_complete($1,$2)',[t,a]));
await as('Sol');
assert.equal(await value('select completed_at > due from public.staff_tasks where id=$1',[t]),true);
await assert.rejects(()=>query('select public.staff_archive($1)',[t]));
await as('Nora'); await query('select public.staff_archive($1)',[t]);
await as('Ana'); assert.equal(await value('select count(*)::int from public.staff_tasks'),0);
await db.exec('reset role');
await query("update auth.users set raw_app_meta_data=raw_app_meta_data || jsonb_build_object('must_change',false,'staff_changed_at',clock_timestamp()) where id=$1",[persons.Paz.id]);
await as('Paz'); assert.equal(await value('select staff_private.role()'),null);
await db.exec('reset role'); persons.Paz.sid=randomUUID();await query('insert into auth.sessions(id,user_id) values($1,$2)',[persons.Paz.sid,persons.Paz.id]);
await as('Paz');assert.equal(await value('select staff_private.role()'),'student');
console.log('OK · RLS, permisos, rotación, checklist compartido, apertura, vencimiento, cierre y archivo.');

await db.exec('reset role');
for (const [name,role,change] of [['Iris','admin',false],['Eva','student',true]]) {
 const id=randomUUID(),sid=randomUUID();
 await query('insert into auth.users(id,email,raw_app_meta_data) values($1,$2,$3)',[id,name+'@ejemplo.ec',JSON.stringify({staff_role:role,must_change:change,staff_name:name})]);
 await query('insert into auth.sessions(id,user_id) values($1,$2)',[sid,id]);
 persons[name]={id,sid};
}
const deactivate=(name)=>query('select public.staff_deactivate($1)',[persons[name].id]);
const create=(title,ids)=>value("select public.staff_create($1,'Instrucciones',$2,now()+interval '1 hour','',array['Primero','Segundo'],$3)",[title,place,ids]);
// Ejecuta el handler real contra las RPC reales, con identidades Auth del fixture.
const accessSource=await readFile(new URL('../supabase/functions/staff-access/index.ts',import.meta.url),'utf8');
let staffAccess;
runInNewContext(stripTypeScriptTypes(accessSource.replace(/^import .*;\r?\n/,'')),{
 Deno:{env:{get:()=> 'fixture'},serve:handler=>{staffAccess=handler;}},
 Response,
 createClient:(_url,_key,options)=>{
  const name=options.global?.headers.Authorization.slice(7);
  return {
   auth:{getUser:async()=>({data:{user:persons[name]||null}})},
   rpc:async(operation,args)=>{
    assert.ok(['staff_assert_admin','staff_deactivate','staff_reinstate'].includes(operation));
    try {
     await as(name);
     await query(args?`select public.${operation}($1)`:`select public.${operation}()`,args?[args.p_user]:[]);
     return {error:null};
    } catch (error) {
     return {error};
    }
   },
  };
 },
});
const throughEdge=(action,actor,userId)=>staffAccess(new Request('https://fixture.invalid/staff-access',{
 method:'POST',headers:{Authorization:`Bearer ${actor}`,'Content-Type':'application/json'},
 body:JSON.stringify({action,userId}),
}));
await as('Nora');
assert.equal(await value('select count(*)::int from public.staff_profiles where not active'),0);
const solo=await create('Trabajo sin corresponsable',[persons.Ana.id]);
const shared=await create('Trabajo con corresponsable',[persons.Ana.id,persons.Leo.id]);
await as('Ana');
const soloToken=await value('select public.staff_open($1)',[solo]);
const sharedToken=await value('select public.staff_open($1)',[shared]);
const [sharedStep,remainingStep]=await query('select id from public.staff_steps where task_id=$1 order by position',[shared]);
await query('select public.staff_step($1,$2,$3,true)',[shared,sharedToken,sharedStep.id]);
await query('select public.staff_observe($1,$2,$3)',[shared,sharedToken,'Avance de Ana']);
await assert.rejects(()=>deactivate('Leo'),{code:'42501'});
await as('Sol'); await assert.rejects(()=>deactivate('Ana'),{code:'42501'});
await db.exec('reset role; set role anon');
await assert.rejects(()=>deactivate('Ana'),{code:'42501'});
await as('Nora'); await assert.rejects(()=>deactivate('Nora'),{code:'23514'});
await assert.rejects(()=>query('select public.staff_deactivate($1)',[randomUUID()]),{code:'P0002'});

const tables=['public.staff_profiles','public.staff_tasks','public.staff_assignments','public.staff_steps','public.staff_observations','staff_private.opens','auth.users'];
const counts=()=>Promise.all(tables.map(table=>value(`select count(*)::int from ${table}`)));
await db.exec('reset role');
const before=await counts();
const [completed]=await query('select completed_at,completed_by,archived_at from public.staff_tasks where id=$1',[t]);
const observations=await query('select * from public.staff_observations order by id');
const steps=await query('select * from public.staff_steps order by id');
await db.exec(`
create function staff_private.test_reject_withdrawal() returns trigger language plpgsql as $$
begin raise exception 'Fallo simulado'; end $$;
create trigger reject_withdrawal before update of withdrawn_at on public.staff_assignments
for each row execute function staff_private.test_reject_withdrawal();
`);
await as('Nora'); await assert.rejects(()=>deactivate('Ana'),/Fallo simulado/);
await db.exec('reset role');
assert.equal(await value('select active from public.staff_profiles where id=$1',[persons.Ana.id]),true);
assert.equal(await value('select banned_until from auth.users where id=$1',[persons.Ana.id]),null);
assert.equal(await value('select count(*)::int from public.staff_assignments where withdrawn_at is not null'),0);
await db.exec('drop trigger reject_withdrawal on public.staff_assignments; drop function staff_private.test_reject_withdrawal()');

const down=await throughEdge('deactivate','Nora',persons.Ana.id);
assert.equal(down.status,200);
assert.deepEqual(await down.json(),{ok:true});
assert.equal(await value('select active from public.staff_profiles where id=$1',[persons.Ana.id]),false);
assert.equal(await value('select count(*)::int from public.staff_tasks where id=$1',[solo]),1);
assert.equal(await value('select count(*)::int from public.staff_assignments where task_id=$1',[solo]),0);
assert.deepEqual(await query('select user_id from public.staff_assignments where task_id=$1',[shared]),[{user_id:persons.Leo.id}]);
assert.deepEqual(await query('select completed_at,completed_by,archived_at from public.staff_tasks where id=$1',[t]),[completed]);
assert.equal(completed.completed_by,persons.Ana.id);
assert.equal(await value('select count(*)::int from public.staff_assignments where task_id=$1 and user_id=$2',[t,persons.Ana.id]),1);
await assert.rejects(()=>query('select public.staff_assign($1,$2)',[solo,[persons.Ana.id]]),/estudiantes activos/);
await db.exec('reset role');
assert.deepEqual(await counts(),before);
assert.deepEqual(await query('select * from public.staff_observations order by id'),observations);
assert.deepEqual(await query('select * from public.staff_steps order by id'),steps);
assert.equal(await value('select banned_until>now() from auth.users where id=$1',[persons.Ana.id]),true);
assert.equal(await value('select closed_at is not null from staff_private.opens where token=$1',[sharedToken]),true);
// La sincronización habitual desde Auth no reactiva el perfil.
await query("update auth.users set raw_app_meta_data=raw_app_meta_data || '{\"staff_name\":\"Ana\"}'::jsonb where id=$1",[persons.Ana.id]);
assert.equal(await value('select active from public.staff_profiles where id=$1',[persons.Ana.id]),false);
const withdrawal=await value('select withdrawn_at from public.staff_assignments where task_id=$1 and user_id=$2',[shared,persons.Ana.id]);
assert.ok(withdrawal);
await as('Nora'); await deactivate('Ana');
await query('select public.staff_assign($1,$2)',[shared,[persons.Leo.id]]);
await db.exec('reset role');
assert.deepEqual(await value('select withdrawn_at from public.staff_assignments where task_id=$1 and user_id=$2',[shared,persons.Ana.id]),withdrawal);

// Se reutiliza el JWT anterior a la baja; la sesión aún existe en el fixture.
await as('Ana');
for (const name of ['profiles','tasks','assignments','places','steps','observations']) {
 assert.equal(await value(`select count(*)::int from public.staff_${name}`),0);
}
await assert.rejects(()=>query('select public.staff_open($1)',[shared]));
await assert.rejects(()=>query('select public.staff_step($1,$2,$3,false)',[shared,sharedToken,sharedStep.id]));
await assert.rejects(()=>query('select public.staff_observe($1,$2,$3)',[solo,soloToken,'No se guarda.']));
await assert.rejects(()=>query('select public.staff_complete($1,$2)',[shared,sharedToken]));
await assert.rejects(()=>query('update public.staff_profiles set active=true'),{code:'42501'});
await as('Leo');
assert.equal(await value('select done from public.staff_steps where id=$1',[sharedStep.id]),true);
assert.deepEqual(await query('select user_id,text from public.staff_observations where task_id=$1',[shared]),[{user_id:persons.Ana.id,text:'Avance de Ana'}]);
assert.equal(await value('select name from public.staff_profiles where id=$1',[persons.Ana.id]),'Ana');
const leoToken=await value('select public.staff_open($1)',[shared]);
await query('select public.staff_step($1,$2,$3,true)',[shared,leoToken,remainingStep.id]);

await as('Eva'); assert.equal(await value('select public.staff_can_rotate()'),true);
await as('Nora'); await deactivate('Eva'); await deactivate('Iris');
await as('Eva'); assert.equal(await value('select public.staff_can_rotate()'),false);
await as('Iris'); await assert.rejects(()=>deactivate('Nora'),{code:'42501'});
await as('Nora'); await assert.rejects(()=>deactivate('Nora'),{code:'23514'});
assert.deepEqual(await query("select id from public.staff_profiles where role='admin' and active"),[{id:persons.Nora.id}]);
console.log('OK · Baja: rollback atómico, bloqueo de Auth en BD, historial, reasignación, corresponsabilidad, JWT previo y último administrador.');

const reinstate=(name)=>query('select public.staff_reinstate($1)',[persons[name].id]);
// El fixture modela el veto de Auth y genera una nueva sesión tras el acceso.
const signIn=(name,sid)=>query(`insert into auth.sessions(id,user_id)
 select $1,id from auth.users where id=$2 and (banned_until is null or banned_until<=now()) returning id`,
 [sid,persons[name].id]);
await as('Leo'); await assert.rejects(()=>reinstate('Ana'),{code:'42501'});
assert.equal((await throughEdge('reinstate','Leo',persons.Ana.id)).status,403);
assert.equal((await throughEdge('reinstate','Nora','sin-uuid')).status,400);
await as('Sol'); await assert.rejects(()=>reinstate('Ana'),{code:'42501'});
await db.exec('reset role; set role anon');
await assert.rejects(()=>reinstate('Ana'),{code:'42501'});
await as('Nora');
await assert.rejects(()=>query('select public.staff_reinstate($1)',[randomUUID()]),{code:'P0002'});
await db.exec('reset role');
const fresh=randomUUID();
assert.deepEqual(await signIn('Ana',fresh),[]);
const otherSession=randomUUID();
await query('insert into auth.sessions(id,user_id) values($1,$2)',[otherSession,persons.Ana.id]);
await query("insert into auth.refresh_tokens values('prev',$1),('other',$2)",[persons.Ana.sid,otherSession]);
const historyBefore=await counts();
const assignsBefore=await query('select * from public.staff_assignments order by task_id,user_id');
const opensBefore=await query('select * from staff_private.opens order by token');
const stepsBefore=await query('select * from public.staff_steps order by id');
const identity=await query('select id,email,raw_app_meta_data from auth.users where id=$1',[persons.Ana.id]);
await db.exec(`
create function staff_private.test_reject_reinstatement() returns trigger language plpgsql as $$
begin raise exception 'Fallo simulado de reintegración'; end $$;
create trigger reject_reinstatement before update of active on public.staff_profiles
for each row when (new.active and not old.active) execute function staff_private.test_reject_reinstatement();
`);
await as('Nora'); await assert.rejects(()=>reinstate('Ana'),/Fallo simulado de reintegración/);
await db.exec('reset role');
assert.equal(await value('select active from public.staff_profiles where id=$1',[persons.Ana.id]),false);
assert.equal(await value('select banned_until>now() from auth.users where id=$1',[persons.Ana.id]),true);
assert.equal(await value('select count(*)::int from auth.sessions where user_id=$1',[persons.Ana.id]),2);
assert.equal(await value('select count(*)::int from auth.refresh_tokens'),2);
await db.exec('drop trigger reject_reinstatement on public.staff_profiles; drop function staff_private.test_reject_reinstatement()');

const up=await throughEdge('reinstate','Nora',persons.Ana.id);
assert.equal(up.status,200);
assert.deepEqual(await up.json(),{ok:true});
assert.equal(await value('select active from public.staff_profiles where id=$1',[persons.Ana.id]),true);
assert.equal(await value('select count(*)::int from public.staff_assignments where task_id=$1',[solo]),0);
assert.deepEqual(await query('select user_id from public.staff_assignments where task_id=$1',[shared]),[{user_id:persons.Leo.id}]);
await db.exec('reset role');
assert.deepEqual(await counts(),historyBefore);
assert.deepEqual(await query('select * from public.staff_assignments order by task_id,user_id'),assignsBefore);
assert.deepEqual(await query('select * from staff_private.opens order by token'),opensBefore);
assert.deepEqual(await query('select * from public.staff_steps order by id'),stepsBefore);
assert.deepEqual(await query('select * from public.staff_observations order by id'),observations);
assert.deepEqual(await query('select id,email,raw_app_meta_data from auth.users where id=$1',[persons.Ana.id]),identity);
assert.equal(await value('select banned_until from auth.users where id=$1',[persons.Ana.id]),null);
assert.equal(await value('select count(*)::int from auth.refresh_tokens'),0);
assert.equal(await value('select count(*)::int from auth.sessions where user_id=$1',[persons.Ana.id]),0);
assert.deepEqual(await signIn('Ana',fresh),[{id:fresh}]);
await as('Nora'); await reinstate('Ana'); // Idempotente: no revoca la sesión recién iniciada.
await query('select public.staff_assign($1,$2)',[shared,[persons.Leo.id,persons.Ana.id,persons.Ana.id]]);
assert.equal(await value('select count(*)::int from public.staff_assignments where task_id=$1',[shared]),2);
await as('Ana',fresh);
assert.equal(await value('select active from public.staff_profiles where id=$1',[persons.Ana.id]),true);
assert.equal(await value('select count(*)::int from public.staff_tasks where id=$1',[shared]),1);
assert.equal(await value('select count(*)::int from public.staff_tasks where id=$1',[solo]),0);
const newToken=await value('select public.staff_open($1)',[shared]);
await query('select public.staff_step($1,$2,$3,true)',[shared,newToken,sharedStep.id]);
await as('Ana');
assert.equal(await value('select count(*)::int from public.staff_profiles'),0);
assert.equal(await value('select count(*)::int from public.staff_tasks'),0);
await assert.rejects(()=>query('select public.staff_step($1,$2,$3,false)',[shared,sharedToken,sharedStep.id]));
await db.exec('reset role');
assert.equal(await value('select closed_at is not null from staff_private.opens where token=$1',[sharedToken]),true);
assert.equal(await value('select count(*)::int from public.staff_assignments where task_id=$1 and user_id=$2',[shared,persons.Ana.id]),1);

// Un bloqueo independiente no se anula y una clave temporal sigue siéndolo.
await query("update auth.users set banned_until=now()+interval '1 day' where id=$1",[persons.Eva.id]);
await as('Nora'); await assert.rejects(()=>reinstate('Eva'),{code:'23514'});
assert.equal(await value('select active from public.staff_profiles where id=$1',[persons.Eva.id]),false);
await db.exec('reset role');
await query("update auth.users set banned_until=timestamptz '9999-12-31 00:00:00+00' where id=$1",[persons.Eva.id]);
await as('Nora'); await reinstate('Eva');
await as('Eva'); assert.equal(await value('select public.staff_can_rotate()'),false);
await db.exec('reset role');
const evaFresh=randomUUID();
assert.deepEqual(await signIn('Eva',evaFresh),[{id:evaFresh}]);
await as('Eva',evaFresh);
assert.equal(await value('select public.staff_can_rotate()'),true);
assert.equal(await value('select must_change from public.staff_profiles where id=$1',[persons.Eva.id]),true);
await db.close();
console.log('OK · Reintegración: misma identidad e historial, transacción, permisos, sesión nueva, revocación, reintento y reasignación sin duplicados.');
