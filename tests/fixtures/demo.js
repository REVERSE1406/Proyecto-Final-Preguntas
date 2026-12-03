// Datos ficticios del ensayo. Supabase usa un adaptador independiente.
const Demo = (() => {
 const key='i2h.staff.demo.v4', sessionKey=key+'.session';
 const admin={id:'admin',name:'Administración',email:'admin@interact2hack.ec',role:'admin',mustChange:false};
 const stamps=h=>'2027-02-19T'+h+':00-05:00';
 function seed(){
  const users=[admin,...['Ana Torres','Leo Vega','Nora Ruiz','Luis Paz'].map((name,i)=>({id:'s'+i,name,email:['ana','leo','nora','luis'][i]+'@demo.ec',role:'student',mustChange:false}))];
  const places=['Salón Azul','Casablanca','Patio Interno Da Vinci','Patio Calderón'].map((name,i)=>({id:'p'+i,name}));
  const rows=[
   ['Probar el audio del escenario',0,'13:45',[2],['Conectar la consola','Probar ambos micrófonos','Ajustar el volumen'],1],
   ['Preparar acreditaciones',1,'15:00',[0,1],['Ordenar las credenciales','Preparar las pulseras','Revisar la lista de equipos','Abrir el punto de entrega'],2],
   ['Montar las mesas de mentoría',2,'15:30',[3],['Distribuir las mesas','Colocar los números'],0],
   ['Señalizar el acceso al patio',3,'16:20',[],['Ubicar los accesos','Instalar las señales'],0],
   ['Recibir a los mentores',1,'13:00',[0],['Verificar la lista','Entregar los pases'],2],
   ['Instalar los puntos de carga',0,'12:40',[1],['Conectar las regletas','Probar los enchufes'],2],
   ['Organizar el punto de hidratación',3,'12:30',[3],['Reponer agua','Colocar los vasos'],2],
   ['Revisar el material de bienvenida',2,'12:15',[2],['Contar los kits','Preparar la mesa'],2]
  ];
  const tasks=rows.map(([title,p,h,ids,labels,n],i)=>({id:'t'+i,title,description:['Verifica que el sonido llegue a todo el salón antes de la siguiente actividad.','Deja lista la mesa de ingreso para recibir a los equipos.','Prepara los puestos para las sesiones con mentores.','Indica el recorrido desde el edificio hasta el patio.'][i]||'Completa la preparación del espacio antes del inicio de la jornada.',placeId:'p'+p,due:stamps(h),assignees:ids.map(n=>'s'+n),steps:labels.map((text,j)=>({id:'step'+j,text,done:j<n})),notes:'',observations:[],completedAt:n===labels.length?stamps(h):null}));
  return {users,places,tasks,origin:Date.now(),secrets:{}};
 }
 const read=()=>JSON.parse(localStorage.getItem(key)||'null')||seed();
 function update(fn){const d=read();const r=fn(d);localStorage.setItem(key,JSON.stringify(d));return r}
 if(!localStorage.getItem(key)) update(()=>{});
 const now=()=>new Date(new Date(stamps('14:00')).getTime()+Date.now()-read().origin);
 let openId=null;
 function session(){let id=sessionStorage.getItem(sessionKey);if(id===null){id='admin';sessionStorage.setItem(sessionKey,id)}return read().users.find(u=>u.id===id)||null}
 function requireAdmin(){if(session()?.role!=='admin')throw Error('Se requiere acceso de administración.')}
 function studentTask(d,id){const u=session(),t=d.tasks.find(t=>t.id===id);if(!u||u.mustChange||!t||t.archivedAt||!t.assignees.includes(u.id)||openId!==id||t.completedAt)throw Error('Esta tarea ya no admite cambios.');return t}
 const hash=async str=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str)))).map(x=>x.toString(16).padStart(2,'0')).join('');
 return {now,session,async login(email,password){const d=read(),u=d.users.find(x=>x.email===email.trim().toLowerCase());if(!u||!(d.secrets[u.id]?d.secrets[u.id]===await hash(password):password===(u.role==='admin'?'Turno!2027-Demo':'Staff!2027-Demo')))throw Error('Revisa el correo y la contraseña.');sessionStorage.setItem(sessionKey,u.id);openId=null;return u},
 logout(){sessionStorage.setItem(sessionKey,'');openId=null},async changePassword(p){const u=session();if(!u||p.length<10)throw Error('Usa al menos 10 caracteres.');const val=await hash(p);update(d=>{if(d.secrets[u.id]===val)throw Error('Elige una clave diferente de la temporal.');d.secrets[u.id]=val;d.users.find(x=>x.id===u.id).mustChange=false})},
 load(){const d=read(),u=session();if(!u||u.mustChange)throw Error('Inicia sesión.');if(u.role==='student'){d.tasks=d.tasks.filter(t=>t.assignees.includes(u.id));const ids=new Set([u.id,...d.tasks.flatMap(t=>t.assignees)]);d.users=d.users.filter(x=>ids.has(x.id))}return {tasks:d.tasks,users:d.users,places:d.places}},
 async createUser({name,email}){requireAdmin();const password='I2h!'+crypto.randomUUID().slice(0,12);const secret=await hash(password);update(d=>{if(d.users.some(x=>x.email===email))throw Error('Este correo ya está registrado.');const id=crypto.randomUUID();d.users.push({id,name,email,role:'student',mustChange:true});d.secrets[id]=secret});return {password}},
 savePlace({id,name}){requireAdmin();update(d=>{if(d.places.some(p=>p.id!==id&&p.name.toLowerCase()===name.toLowerCase()))throw Error('Ese lugar ya existe.');if(id)d.places.find(p=>p.id===id).name=name;else d.places.push({id:crypto.randomUUID(),name})})},
 createTask(task){requireAdmin();update(d=>d.tasks.push({...task,id:crypto.randomUUID(),steps:task.steps.map(text=>({id:crypto.randomUUID(),text,done:false})),completedAt:null,observations:[]}))},
 assignTask(id,assignees){requireAdmin();update(d=>{d.tasks.find(t=>t.id===id).assignees=assignees})},
 archiveTask(id){requireAdmin();update(d=>{d.tasks.find(t=>t.id===id).archivedAt=now().toISOString()})},
 closeTask(){openId=null},
 openTask(id){openId=null;const t=read().tasks.find(t=>t.id===id);if(!t||!t.assignees.includes(session()?.id)||session().mustChange||t.archivedAt||now()>=new Date(t.due))throw Error('El plazo terminó. Ya no puedes abrir esta tarea.');openId=id},
 toggleStep(id,sid,done){update(d=>{studentTask(d,id).steps.find(s=>s.id===sid).done=done})},
 observeTask(id,text){update(d=>studentTask(d,id).observations.push({text,userId:session().id,at:now().toISOString()}))},
 completeTask(id){update(d=>{const t=studentTask(d,id);if(!t.steps.every(s=>s.done))throw Error('Completa todos los pasos.');t.completedAt=now().toISOString()})}
 };
})();
