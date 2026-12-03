// Prueba en PostgreSQL/WASM. El esquema auth mínimo representa las identidades de prueba.
import {PGlite} from '@electric-sql/pglite';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';

const db=new PGlite();
const query=async(sql,args=[])=>(await db.query(sql,args)).rows;
const value=async(sql,args=[])=>Object.values((await query(sql,args))[0])[0];
await db.exec(`
create schema auth;
create role anon; create role authenticated; create role service_role;
create table auth.users(id uuid primary key,email text,raw_app_meta_data jsonb);
create table auth.sessions(id uuid primary key,user_id uuid,created_at timestamptz default now());
create function auth.uid() returns uuid language sql stable as $$select current_setting('test.uid',true)::uuid$$;
create function auth.jwt() returns jsonb language sql stable as $$select jsonb_build_object('session_id',current_setting('test.sid',true))$$;
grant usage on schema auth to authenticated;
`);
await db.exec(await readFile(new URL('../supabase/migrations/202612020001_staff.sql',import.meta.url),'utf8'));
const persons={};
for (const [name,role,change] of [['Nora','admin',false],['Ana','student',false],['Leo','student',false],['Mia','student',false],['Paz','student',true],['Sol','viewer',false]]) {
 const id=randomUUID(),sid=randomUUID();
 await query('insert into auth.users values ($1,$2,$3)',[id,name+'@ejemplo.ec',JSON.stringify({staff_role:role,must_change:change,staff_name:name})]);
 await query('insert into auth.sessions(id,user_id) values($1,$2)',[sid,id]);
 persons[name]={id,sid};
}
async function as(name) {
 await db.exec('reset role');
 await query("select set_config('test.uid',$1,false),set_config('test.sid',$2,false)",[persons[name].id,persons[name].sid]);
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
await db.close();console.log('OK · RLS, permisos, rotación, checklist compartido, apertura, vencimiento, cierre y archivo.');
