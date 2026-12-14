// Standards unit: every NFPA standard mentioned in the documents. Questions are generated deterministically from this table.
(function(){
// [number, group, Spanish topic, English topic]
const T=[
['1000','P','Sistemas de acreditación y certificación de calificaciones profesionales (ProQual)','Accreditation and certification systems for professional qualifications (ProQual)'],
['1001','P','Calificaciones profesionales mínimas de los bomberos','Minimum professional qualifications for firefighters'],
['1002','P','Calificaciones de conductores y operadores de vehículos de bomberos','Qualifications of fire apparatus drivers and operators'],
['1003','P','Calificaciones de bomberos de aeropuerto','Qualifications of airport firefighters'],
['1006','P','Calificaciones del personal de rescate técnico','Qualifications of technical rescue personnel'],
['1021','P','Calificaciones profesionales de oficiales de bomberos','Professional qualifications of fire officers'],
['1031','P','Calificaciones de inspectores de incendios y examinadores de planos','Qualifications of fire inspectors and plan examiners'],
['1033','P','Calificaciones de investigadores de incendios','Qualifications of fire investigators'],
['1035','P','Educador en seguridad humana','Life safety educator'],
['1037','P','Calificaciones del jefe auxiliar de bomberos (fire marshal)','Qualifications of the fire marshal'],
['1051','P','Calificaciones de bomberos forestales','Qualifications of wildland firefighters'],
['1072','P','Calificaciones de respondedores de materiales peligrosos y armas de destrucción masiva','Qualifications of hazardous materials and weapons of mass destruction responders'],
['1521','P','Calificaciones de los oficiales de seguridad del departamento de bomberos','Qualifications of fire department safety officers'],
['1500','P','Programa de salud y seguridad ocupacional del departamento de bomberos','Fire department occupational safety and health program'],
['1710','P','Organización y despliegue de departamentos de bomberos de carrera','Organization and deployment of career fire departments'],
['1720','P','Organización y despliegue de departamentos de bomberos voluntarios','Organization and deployment of volunteer fire departments'],
['1620','P','Planeación pre-incidente','Pre-incident planning'],
['1971','E','EPP para incendios estructurales','Protective ensembles for structural firefighting'],
['1851','E','Selección, cuidado y mantenimiento del EPP estructural','Selection, care and maintenance of structural PPE'],
['1975','E','Ropa de trabajo y uniformes de estación','Station and work uniforms'],
['1977','E','Ropa y equipo de protección para incendios forestales','Protective clothing and equipment for wildland firefighting'],
['1981','E','Aparatos de respiración autónoma (SCBA) de circuito abierto','Open-circuit self-contained breathing apparatus (SCBA)'],
['1852','E','Selección, cuidado y mantenimiento del SCBA de circuito abierto','Selection, care and maintenance of open-circuit SCBA'],
['1982','E','Sistemas de seguridad de alerta personal (PASS)','Personal alert safety systems (PASS)'],
['1983','E','Cuerda y equipo de seguridad de vida','Life safety rope and equipment'],
['1408','E','Entrenamiento en el uso de cámaras termográficas','Training in the use of thermal imaging cameras'],
['1801','E','Cámaras termográficas para bomberos','Thermal imaging cameras for firefighters'],
['1901','A','Vehículos automotores de bomberos','Automotive fire apparatus'],
['1931','A','Diseño y fabricación de escaleras portátiles','Design and manufacture of ground ladders'],
['1932','A','Uso, inspección y pruebas de escaleras portátiles','Use, inspection and testing of ground ladders'],
['1961','A','Fabricación y resistencia de las mangueras contra incendios','Manufacture and strength of fire hose'],
['1962','A','Uso, prueba e inspección de las mangueras contra incendios','Use, testing and inspection of fire hose'],
['1963','A','Conexiones y acoples de mangueras','Fire hose connections and couplings'],
['10','A','Extintores portátiles contra incendios','Portable fire extinguishers'],
['14','A','Sistemas de tuberías verticales y de mangueras','Standpipe and hose systems'],
['25','A','Inspección y prueba de sistemas de protección contra incendios a base de agua','Inspection and testing of water-based fire protection systems'],
['1142','A','Suministro de agua para extinción de incendios en zonas rurales','Water supplies for rural firefighting'],
['1221','A','Sistemas de comunicación de emergencia','Emergency communications systems'],
['1406','A','Entrenamiento con fuego real en exteriores','Outdoor live-fire training'],
['5000','C','Código de construcción y seguridad de edificaciones','Building construction and safety code'],
['101','C','Código de seguridad humana','Life Safety Code'],
['220','C','Tipos de construcción de edificaciones','Types of building construction'],
['70E','C','Seguridad eléctrica en el lugar de trabajo','Electrical safety in the workplace'],
['400','C','Código de materiales peligrosos','Hazardous materials code'],
['921','C','Guía para investigaciones de incendios y explosiones','Guide for fire and explosion investigations']];
const GROUP={P:'Personal, capacitación y organización',E:'EPP, SCBA y equipo de rescate',A:'Equipo, vehículos y sistemas',C:'Códigos y otras normas'};
const GROUPEN={P:'Personnel, training and organization',E:'PPE, SCBA and rescue equipment',A:'Equipment, vehicles and systems',C:'Codes and other standards'};
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let R=rng(20270807);
const pick=(arr,k,ex,len)=>{const c=arr.filter(x=>x!==ex);c.sort((a,b)=>Math.abs(len(a)-len(ex))-Math.abs(len(b)-len(ex))+ (R()-.5)*14);return c.slice(0,k)};
const num=e=>'NFPA '+e[0];
function mcA(e,pool){ // number -> topic
 const d=pick(pool,3,e,x=>x[2].length);const opts=[e,...d].map((x,i)=>[x[2],x[3],i?('NFPA '+x[0]+' cubre: '+x[2].toLowerCase()+'.'):'Correcto.',i?('NFPA '+x[0]+' covers: '+x[3].toLowerCase()+'.'):'Correct.']);
 opts[0][2]='Correcto: NFPA '+e[0]+' trata de '+e[2].toLowerCase()+'.';opts[0][3]='Correct: NFPA '+e[0]+' covers '+e[3].toLowerCase()+'.';
 return {s:'NFPA',t:'mc',q:['¿Qué regula la NFPA '+e[0]+'?','What does NFPA '+e[0]+' cover?'],c:0,o:opts.map(x=>[[x[0],x[1]],[x[2],x[3]]])};
}
function mcB(e,pool){ // topic -> number
 const d=pick(pool,3,e,x=>x[0].length);const opts=[e,...d].map((x,i)=>['NFPA '+x[0],'NFPA '+x[0],i?('NFPA '+x[0]+' trata de '+x[2].toLowerCase()+'.'):('Correcto: NFPA '+x[0]+' trata de '+x[2].toLowerCase()+'.'),i?('NFPA '+x[0]+' covers '+x[3].toLowerCase()+'.'):('Correct: NFPA '+x[0]+' covers '+x[3].toLowerCase()+'.')]);
 return {s:'NFPA',t:'mc',q:['¿Qué norma NFPA se ocupa de: '+e[2].toLowerCase()+'?','Which NFPA standard covers: '+e[3].toLowerCase()+'?'],c:0,o:opts.map(x=>[[x[0],x[1]],[x[2],x[3]]])};
}
let MC=0;
function match(es){ // up to 4 entries
 MC++;return {s:'NFPA',t:'ma',q:['Une cada norma NFPA con lo que regula (serie '+MC+').','Match each NFPA standard with what it covers (set '+MC+').'],pairs:es.map(e=>[['NFPA '+e[0],'NFPA '+e[0]],[e[2],e[3]]]),e:['Cada norma trata de un tema distinto del servicio de bomberos.','Each standard covers a different topic of the fire service.']};
}
// Position of the correct option is randomized with the seeded generator so it varies but stays stable between loads.
function place(q){const k=Math.floor(R()*4);const c=q.o[0];const rest=q.o.slice(1);rest.splice(k,0,c);q.o=rest;q.c=k;return q}
const byG={};T.forEach(e=>{(byG[e[1]]=byG[e[1]]||[]).push(e)});
const lessons=[],poolQ=[];
const NAMES={P:['Personal y organización','Personnel and organization'],E:['EPP, SCBA y rescate','PPE, SCBA and rescue'],A:['Vehículos, mangueras y sistemas','Apparatus, hose and systems'],C:['Códigos y otras normas','Codes and other standards']};
const FACT={ // extra detail questions from the chapters, attached to a group
P:[],E:[],A:[],C:[]};
function F(g,q){FACT[g].push(q)}
F('E',Q('NFPA','Según el texto, ¿cada cuánto debe inspeccionarse la pieza facial del SCBA conforme a NFPA 1852?','According to the text, when should the SCBA facepiece be inspected under NFPA 1852?',1,[
 ['Solo una vez al año','Only once a year','Debe revisarse antes y después de cada uso.','It must be checked before and after each use.'],
 ['Antes y después de cada uso','Before and after each use','Correcto: así se detectan daños y suciedad.','Correct: this catches damage and dirt.'],
 ['Solo cuando falla','Only when it fails','Debe revisarse antes de que falle.','It must be checked before it fails.'],
 ['Solo al comprarla','Only when purchased','Debe revisarse en cada uso.','It must be checked at every use.']]));
F('E',Q('NFPA','Según el texto, ¿qué porcentajes del contenido del cilindro debe mostrar el HUD del SCBA?','According to the text, which cylinder contents must the SCBA HUD display?',2,[
 ['25, 10 y 5 %','25, 10 and 5 %','No son los valores del texto.','Those are not the text’s values.'],
 ['100 y 0 %','100 and 0 %','Muestra más incrementos.','It shows more increments.'],
 ['100, 75, 50 y 35 %','100, 75, 50 and 35 %','Correcto: son los incrementos mínimos indicados.','Correct: these are the stated minimum increments.'],
 ['90, 60 y 30 %','90, 60 and 30 %','No son los valores del texto.','Those are not the text’s values.']]));
F('E',Q('NFPA','¿Qué estándares citan los textos para probar, mantener y activar el PASS?','Which standards does the text cite for testing, maintaining and activating the PASS?',0,[
 ['NFPA 1500 y NFPA 1982','NFPA 1500 and NFPA 1982','Correcto: además de los POE y las instrucciones del fabricante.','Correct: besides department SOPs and manufacturer instructions.'],
 ['NFPA 1931 y NFPA 1932','NFPA 1931 and NFPA 1932','Son de escaleras portátiles.','Those are for ground ladders.'],
 ['NFPA 1961 y NFPA 1962','NFPA 1961 and NFPA 1962','Son de mangueras.','Those are for hose.'],
 ['NFPA 1901 y NFPA 1710','NFPA 1901 and NFPA 1710','Son de vehículos y organización.','Those are for apparatus and organization.']]));
F('E',Q('NFPA','¿Qué prendas del EPP estructural deben tener bandas reflectivas según NFPA 1971?','Which structural PPE garments must have reflective bands under NFPA 1971?',3,[
 ['Solo el casco','Only the helmet','También chaquetas y pantalones.','Jackets and pants as well.'],
 ['Solo las botas','Only the boots','También chaquetas y pantalones.','Jackets and pants as well.'],
 ['Solo los guantes','Only the gloves','También chaquetas y pantalones.','Jackets and pants as well.'],
 ['Chaquetas y pantalones','Jackets and pants','Correcto: aumentan la visibilidad.','Correct: they increase visibility.']]));
F('A',Q('NFPA','Según NFPA 1931, ¿a qué distancia de la zapata debe marcarse la longitud designada de la escalera?','Under NFPA 1931, how far from the foot must the ladder’s designated length be marked?',1,[
 ['A 30 cm del último peldaño','30 cm from the last rung','No es la medida indicada.','That is not the stated distance.'],
 ['A 12 pulgadas (300 mm) de la zapata','12 in (300 mm) from the foot','Correcto: se marca en un punto visible.','Correct: it is marked at a visible point.'],
 ['A 1 metro de la zapata','1 m from the foot','No es la medida indicada.','That is not the stated distance.'],
 ['En el extremo superior','At the top end','No es la ubicación indicada.','That is not the stated location.']]));
F('A',Q('NFPA','¿Qué debe incluir la placa del fabricante de una escalera según NFPA 1931?','What must the ladder manufacturer’s plate include under NFPA 1931?',0,[
 ['El mes y el año de fabricación','The month and year of manufacture','Correcto: también identifica al fabricante.','Correct: it also identifies the manufacturer.'],
 ['El nombre del bombero que la usa','The name of the firefighter using it','No es parte de la placa.','It is not part of the plate.'],
 ['El color del departamento','The department color','No es parte de la placa.','It is not part of the plate.'],
 ['La fecha de la última limpieza','The date of the last cleaning','No es parte de la placa.','It is not part of the plate.']]));
F('A',Q('NFPA','¿Cuándo se deben realizar pruebas a una escalera según NFPA 1932?','When must a ladder be tested under NFPA 1932?',2,[
 ['Nunca, si se ve bien','Never, if it looks fine','Se prueba tras exposiciones severas.','It is tested after severe exposures.'],
 ['Solo cada diez años','Only every ten years','No es el criterio del texto.','That is not the text’s criterion.'],
 ['Después de usos con altas temperaturas o trabajo pesado','After uses involving high heat or heavy work','Correcto: se verifica que sigan aptas.','Correct: you verify they are still fit.'],
 ['Solo al comprarla','Only when purchased','También se prueba durante su vida útil.','It is also tested during its service life.']]));
F('A',Q('NFPA','Según el texto, ¿con qué frecuencia se inspecciona una manguera conforme a NFPA 1962?','According to the text, how often is hose inspected under NFPA 1962?',3,[
 ['Solo cuando falla','Only when it fails','Se inspecciona de forma regular.','It is inspected on a regular basis.'],
 ['Cada cinco años','Every five years','Es un intervalo demasiado largo.','That interval is far too long.'],
 ['Solo en entrenamientos','Only in trainings','Se inspecciona tras cada uso.','It is inspected after each use.'],
 ['Después de cada uso y al menos una vez al año si no se usa','After each use and at least yearly if unused','Correcto: es el criterio de la norma.','Correct: this is the standard’s criterion.']]));
F('P',Q('NFPA','¿Qué otra norma exige NFPA 1001 que cumplan los bomberos además de sus propios criterios?','Which other standard does NFPA 1001 require firefighters to meet besides its own criteria?',2,[
 ['NFPA 1931','NFPA 1931','Es de escaleras portátiles.','It is for ground ladders.'],
 ['NFPA 1962','NFPA 1962','Es de mangueras.','It is for hose.'],
 ['NFPA 1072','NFPA 1072','Correcto: requisitos de materiales peligrosos.','Correct: hazardous materials requirements.'],
 ['NFPA 5000','NFPA 5000','Es un código de construcción.','It is a building code.']]));
F('P',Q('NFPA','¿Qué serie de normas debe cumplir la capacitación antes de asignar a alguien a la extinción?','Which standards series must training meet before someone is assigned to firefighting?',0,[
 ['La serie NFPA 1000 (ProQual)','The NFPA 1000 series (ProQual)','Correcto: acredita y certifica las calificaciones.','Correct: it accredits and certifies qualifications.'],
 ['La serie NFPA 1900','The NFPA 1900 series','Es de vehículos.','It is for apparatus.'],
 ['La serie NFPA 1100','The NFPA 1100 series','No es la serie del texto.','It is not the text’s series.'],
 ['La serie NFPA 5000','The NFPA 5000 series','Es de construcción.','It is for construction.']]));
F('C',Q('NFPA','Según el documento de edificaciones, ¿qué estándares cumplen las casas prefabricadas?','According to the buildings document, which standards do manufactured homes meet?',1,[
 ['Los códigos locales únicamente','Local codes only','Eso es lo de las casas modulares.','That applies to modular homes.'],
 ['Los estándares HUD, más estrictos que los códigos locales','HUD standards, stricter than local codes','Correcto: las modulares siguen los códigos locales.','Correct: modular homes follow local codes.'],
 ['Ninguno','None','Sí deben cumplir un estándar.','They must meet a standard.'],
 ['Solo NFPA 1971','Only NFPA 1971','Es de EPP, no de construcción.','It is for PPE, not construction.']]));
F('C',Q('NFPA','¿Cuáles son los principales códigos de construcción en EE. UU. según el documento?','Which are the main building codes in the U.S. according to the document?',3,[
 ['NFPA 1500 y OSHA','NFPA 1500 and OSHA','No son códigos de construcción.','They are not building codes.'],
 ['NFPA 10 y NFPA 14','NFPA 10 and NFPA 14','Son de extintores y tuberías.','Those cover extinguishers and standpipes.'],
 ['NFPA 1001 y HUD','NFPA 1001 and HUD','No son códigos de construcción principales.','They are not the main building codes.'],
 ['NFPA 5000 e IBC','NFPA 5000 and the IBC','Correcto: regulan el tipo de edificación.','Correct: they regulate the building type.']]));
Object.keys(byG).forEach(g=>{
 const G=byG[g];const m=G.length;const ex=[];
 const at=i=>G[((i%m)+m)%m];
 ex.push(match([0,1,2,3].map(at)));
 ex.push(match([4,5,6,7].map(at)));
 [0,2,4].forEach(i=>ex.push(place(mcA(at(i),G))));
 [1,3,5].forEach(i=>ex.push(place(mcB(at(i),G))));
 // swap one generated mc for a detail fact when available
 const fs=FACT[g];let fi=0;
 while(fs.length&&fi<2&&ex.length>5){const idx=ex.length-1-fi;ex.splice(idx,1,fs[fi]);fi++}
 lessons.push({id:'g'+g.toLowerCase(),name:NAMES[g],cards:[
  ['Normas de esta lección: '+G.map(e=>'NFPA '+e[0]+' ('+e[2].toLowerCase()+')').join('; ')+'.','Standards in this lesson: '+G.map(e=>'NFPA '+e[0]+' ('+e[3].toLowerCase()+')').join('; ')+'.'],
  ['Tip: los números de NFPA se aprenden mejor por familias. Aquí agrupamos '+GROUP[g].toLowerCase()+'.','Tip: NFPA numbers are easier to learn by family. Here we group: '+GROUPEN[g].toLowerCase()+'.']],ex:ex.slice(0,8)});
 // pool: the remaining mc directions plus extra facts
 G.forEach((e,i)=>{ if(i%2===0) poolQ.push(place(mcB(e,G))); else poolQ.push(place(mcA(e,G))); });
 fs.slice(fi).forEach(f=>poolQ.push(f));
});
// cross-family questions: distractors from the whole table
const ALLT=T;
const cross=[];['1001','1971','1981','1962','1931','5000','1500','1982'].forEach(n=>{const e=T.find(x=>x[0]===n);cross.push(place(mcA(e,ALLT)))});
['1710','1851','1901','10','1983','1408'].forEach(n=>{const e=T.find(x=>x[0]===n);cross.push(place(mcB(e,ALLT)))});
const seenL={};lessons.forEach(l=>l.ex.forEach(q=>{seenL[q.q[0]]=1}));
const chk=[];[['B','1001'],['A','1971'],['B','1962'],['A','1982'],['B','1983'],['A','1710']].forEach(p=>{if(chk.length>=3)return;const e=T.find(x=>x[0]===p[1]);const q=place(p[0]==='A'?mcA(e,ALLT):mcB(e,ALLT));if(!seenL[q.q[0]]){seenL[q.q[0]]=1;chk.push(q)}});
const check=chk;
const unit={id:'nfpa',name:['Estándares NFPA','NFPA standards'],always:true,lessons:lessons,check:check,pool:poolQ.concat(cross)};
// remove duplicates by prompt
unit.pool=unit.pool.filter(q=>{const k=q.q[0];if(seenL[k])return false;seenL[k]=1;return true});
UNITS.push(unit);
})();
