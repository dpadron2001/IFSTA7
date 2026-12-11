// Pilot content: Unit 4 (Fire dynamics) and Unit 5 (PPE and SCBA). Each text is [Spanish, English].
const L=(a,b)=>[a,b];
// mc option = [text, why-text]; c = index of the correct option (the app shuffles the options)
const UNITS=[
{id:'u4',name:L('Dinámica del fuego','Fire dynamics'),lessons:[
 {id:'a',name:L('Fuego básico','Fire basics'),sk:L('Fuego básico','Fire basics'),
  cards:[
   L('El triángulo del fuego tiene tres elementos: combustible (agente reductor), oxígeno (agente oxidante) y calor. El tetraedro agrega un cuarto: la reacción química en cadena. Quitar cualquiera de los cuatro detiene la combustión con llamas.','The fire triangle has three elements: fuel (reducing agent), oxygen (oxidizing agent) and heat. The tetrahedron adds a fourth: the chemical chain reaction. Removing any of the four stops flaming combustion.'),
   L('Ignición pilotada: hay una fuente externa (chispa, llama). Autoignición: el material se calienta hasta encenderse solo. La temperatura de autoignición siempre es más alta que la de ignición pilotada.','Piloted ignition: an outside source (spark, flame) is present. Autoignition: the material is heated until it ignites on its own. Autoignition temperature is always higher than piloted ignition temperature.'),
   L('Un sólido se convierte en gases combustibles por pirólisis. Un líquido pasa a vapor por vaporización. Solo esos gases o vapores arden con llama.','A solid becomes combustible gases through pyrolysis. A liquid becomes vapor through vaporization. Only those gases or vapors burn with flame.')],
  ex:[
   {s:'Fuego básico',t:'mc',q:L('¿Qué agrega el tetraedro del fuego al triángulo del fuego?','What does the fire tetrahedron add to the fire triangle?'),c:0,o:[
    [L('La reacción química en cadena','The chemical chain reaction'),L('Correcto: es el cuarto elemento y mantiene la combustión con llamas.','Correct: it is the fourth element and sustains flaming combustion.')],
    [L('Una fuente de ignición externa','An outside ignition source'),L('La ignición pilotada es un modo de encender el fuego, no un elemento del tetraedro.','Piloted ignition is a way to start a fire, not an element of the tetrahedron.')],
    [L('Una mayor concentración de oxígeno','A higher oxygen concentration'),L('El oxígeno ya es un elemento del triángulo; su concentración no es un elemento nuevo.','Oxygen is already part of the triangle; its concentration is not a new element.')],
    [L('Un segundo tipo de combustible','A second type of fuel'),L('El combustible ya está en el triángulo; no se cuenta dos veces.','Fuel is already in the triangle; it is not counted twice.')]]},
   {s:'Fuego básico',t:'mc',q:L('¿Cómo se compara la temperatura de autoignición de una sustancia con su temperatura de ignición pilotada?','How does a substance’s autoignition temperature compare with its piloted ignition temperature?'),c:2,o:[
    [L('Es más baja, porque el material ya está caliente','It is lower, because the material is already hot'),L('Al contrario: sin chispa se necesita más calor, no menos.','The opposite: without a spark more heat is needed, not less.')],
    [L('Es igual; solo cambia si hay chispa','It is the same; it only changes if there is a spark'),L('Son temperaturas distintas; sin fuente externa hace falta más temperatura.','They are different temperatures; without an outside source more heat is needed.')],
    [L('Siempre es más alta','It is always higher'),L('Correcto: sin fuente externa el material debe calentarse mucho más.','Correct: without an outside source the material must be heated much more.')],
    [L('Depende solo de la humedad del ambiente','It depends only on ambient humidity'),L('Existe una relación fija: la autoignición siempre es mayor.','There is a fixed relationship: autoignition is always higher.')]]},
   {s:'Fuego básico',t:'or',q:L('Ordena cómo arde un combustible sólido.','Put in order how a solid fuel burns.'),items:[
    L('El sólido se calienta','The solid is heated'),L('La pirólisis libera gases combustibles','Pyrolysis releases combustible gases'),L('Los gases se mezclan con el oxígeno','The gases mix with oxygen'),L('Los gases se encienden y aparece la llama','The gases ignite and flame appears')],e:L('El sólido no arde directamente: primero se calienta, la pirólisis genera gases, estos se mezclan con oxígeno y luego se encienden.','A solid does not burn directly: it is heated first, pyrolysis creates gases, they mix with oxygen and then ignite.')},
   {s:'Fuego básico',t:'ma',q:L('Une cada término con su descripción.','Match each term with its description.'),pairs:[
    [L('Pirólisis','Pyrolysis'),L('Un sólido se convierte en gases','A solid turns into gases')],[L('Vaporización','Vaporization'),L('Un líquido pasa a vapor','A liquid turns into vapor')],[L('Ignición pilotada','Piloted ignition'),L('Enciende por una fuente externa','Ignites from an outside source')],[L('Autoignición','Autoignition'),L('Enciende sin fuente externa','Ignites with no outside source')]],e:L('Pirólisis es para sólidos y vaporización para líquidos; la ignición pilotada necesita fuente externa y la autoignición no.','Pyrolysis is for solids and vaporization for liquids; piloted ignition needs an outside source and autoignition does not.')}]},
 {id:'b',name:L('Humo y gases','Smoke and gases'),sk:L('Humo y gases','Smoke and gases'),
  cards:[
   L('El humo es una mezcla de gases, vapor y partículas sólidas, producto de la combustión incompleta. Todo humo es tóxico y además es combustible: puede quemarse o explotar.','Smoke is a mix of gases, vapor and solid particles, a product of incomplete combustion. All smoke is toxic and also combustible: it can burn or explode.'),
   L('Monóxido de carbono (CO): incoloro e inodoro; se une a la hemoglobina unas 200 veces mejor que el oxígeno. Cianuro de hidrógeno (HCN): unas 35 veces más tóxico que el CO; impide que las células usen el oxígeno. Dióxido de carbono (CO₂): desplaza el oxígeno.','Carbon monoxide (CO): colorless and odorless; it binds to hemoglobin about 200 times better than oxygen. Hydrogen cyanide (HCN): about 35 times more toxic than CO; it stops cells from using oxygen. Carbon dioxide (CO₂): displaces oxygen.'),
   L('NFPA y OSHA: atmósfera deficiente en oxígeno es la que tiene menos de 19,5 %; enriquecida, más de 23,5 %. El aire normal tiene cerca de 21 %.','NFPA and OSHA: an oxygen-deficient atmosphere has less than 19.5 %; enriched, more than 23.5 %. Normal air has about 21 %.')],
  ex:[
   {s:'Humo y gases',t:'mc',q:L('¿Por qué el monóxido de carbono (CO) es tan peligroso?','Why is carbon monoxide (CO) so dangerous?'),c:1,o:[
    [L('Impide que las células usen el oxígeno','It stops cells from using oxygen'),L('Ese es el mecanismo del cianuro (HCN), no del CO.','That is how cyanide (HCN) works, not CO.')],
    [L('Se une a la hemoglobina unas 200 veces mejor que el oxígeno','It binds to hemoglobin about 200 times better than oxygen'),L('Correcto: la sangre transporta menos oxígeno y hay hipoxia.','Correct: the blood carries less oxygen and hypoxia follows.')],
    [L('Desplaza el oxígeno del aire de la habitación sin unirse a la sangre','It displaces oxygen from the room air without binding to the blood'),L('Así actúa el CO₂; el CO actúa en la sangre.','That is how CO₂ acts; CO acts in the blood.')],
    [L('Quema directamente el tejido pulmonar','It directly burns lung tissue'),L('El CO es un asfixiante, no un gas que queme el tejido.','CO is an asphyxiant, not a gas that burns tissue.')]]},
   {s:'Humo y gases',t:'mc',q:L('¿Cómo actúa el cianuro de hidrógeno (HCN) en el cuerpo?','How does hydrogen cyanide (HCN) act in the body?'),c:3,o:[
    [L('Se une a la hemoglobina y baja el transporte de oxígeno','It binds to hemoglobin and lowers oxygen transport'),L('Eso describe al CO.','That describes CO.')],
    [L('Desplaza el oxígeno del ambiente sin ser tóxico','It displaces ambient oxygen without being toxic'),L('Eso describe al CO₂; el HCN sí es muy tóxico.','That describes CO₂; HCN is highly toxic.')],
    [L('Solo irrita la piel y los ojos','It only irritates skin and eyes'),L('Es un asfixiante con efectos graves en corazón y cerebro.','It is an asphyxiant with serious effects on heart and brain.')],
    [L('Evita que las células usen el oxígeno','It prevents cells from using oxygen'),L('Correcto: afecta al corazón y al cerebro y es unas 35 veces más tóxico que el CO.','Correct: it targets the heart and brain and is about 35 times more toxic than CO.')]]},
   {s:'Humo y gases',t:'mc',q:L('Llega a una habitación con humo ligero y casi incoloro. ¿Cómo debe tratarlo?','You reach a room with light, almost colorless smoke. How should you treat it?'),c:2,o:[
    [L('Como un problema solo de visibilidad','As a visibility problem only'),L('Todo humo es tóxico, aunque se vea claro.','All smoke is toxic, even when it looks clear.')],
    [L('Como seguro sin SCBA si el olor es leve','As safe without SCBA if the smell is mild'),L('El CO es inodoro: el olor no indica seguridad.','CO is odorless: smell does not indicate safety.')],
    [L('Como tóxico y combustible, con SCBA','As toxic and combustible, with SCBA'),L('Correcto: el humo puede quemarse o explotar y contiene gases tóxicos.','Correct: smoke can burn or explode and contains toxic gases.')],
    [L('Como peligroso solo si hay llamas visibles','As dangerous only if flames are visible'),L('El humo es peligroso aunque no se vean llamas.','Smoke is dangerous even when no flames are visible.')]]},
   {s:'Humo y gases',t:'mc',q:L('¿Por debajo de qué concentración de oxígeno se considera una atmósfera deficiente en oxígeno?','Below what oxygen concentration is an atmosphere considered oxygen-deficient?'),c:0,o:[
    [L('19,5 %','19.5 %'),L('Correcto: es el criterio de NFPA y OSHA.','Correct: this is the NFPA and OSHA criterion.')],
    [L('21 %','21 %'),L('Es la concentración normal del aire, no una deficiencia.','It is normal air concentration, not a deficiency.')],
    [L('15 %','15 %'),L('A 15 % ya hay peligro: el límite de deficiencia es 19,5 %.','At 15 % there is already danger: the deficiency limit is 19.5 %.')],
    [L('23,5 %','23.5 %'),L('Por encima de 23,5 % la atmósfera es enriquecida, no deficiente.','Above 23.5 % the atmosphere is enriched, not deficient.')]]}]}],
check:[
 {s:'Comportamiento del fuego',t:'or',q:L('Ordena las cuatro etapas del desarrollo del fuego.','Put the four stages of fire development in order.'),items:[L('Incipiente','Incipient'),L('Crecimiento','Growth'),L('Desarrollo pleno','Fully developed'),L('Decaimiento','Decay')],e:L('El fuego comienza incipiente, crece, llega al desarrollo pleno y termina en decaimiento.','A fire starts incipient, grows, reaches full development and ends in decay.')},
 {s:'Comportamiento del fuego',t:'mc',q:L('Según el texto, ¿qué es un flashover?','According to the text, what is a flashover?'),c:1,o:[
  [L('Una explosión al entrar aire a un espacio sin oxígeno','An explosion when air enters a space without oxygen'),L('Eso es un backdraft.','That is a backdraft.')],
  [L('La transición rápida del crecimiento al desarrollo pleno','The rapid transition from growth to fully developed'),L('Correcto: es una transición, no una etapa aparte.','Correct: it is a transition, not a separate stage.')],
  [L('Gases del techo que arden y propagan la llama por la capa de gas','Ceiling gases that burn and spread flame through the gas layer'),L('Eso es un rollover, indicador que puede preceder al flashover.','That is a rollover, an indicator that can precede flashover.')],
  [L('La etapa en que el fuego baja por falta de combustible','The stage in which the fire drops for lack of fuel'),L('Eso es el decaimiento.','That is decay.')]]},
 {s:'Comportamiento del fuego',t:'mc',q:L('Una puerta está caliente y sale humo pulsante por las rendijas. Si se abre aire de golpe, ¿qué puede ocurrir?','A door is hot and pulsing smoke leaks from the gaps. If air is let in suddenly, what can happen?'),c:2,o:[
  [L('Las llamas aisladas del techo encienden todo el contenido a la vez','Isolated ceiling flames ignite all contents at once'),L('Eso describe un flashover por calor radiado, no la entrada de aire.','That describes a flashover from radiant heat, not an inrush of air.')],
  [L('El fuego se apaga por falta de oxígeno','The fire goes out for lack of oxygen'),L('Introducir oxígeno lo avivaría, no lo apagaría.','Adding oxygen would feed it, not put it out.')],
  [L('Una combustión explosiva de gases sobrecalentados (backdraft)','An explosive burn of superheated gases (backdraft)'),L('Correcto: el fuego limitado por ventilación se reaviva al recibir oxígeno.','Correct: a ventilation-limited fire reignites when given oxygen.')],
  [L('Solo cambia la visibilidad','Only visibility changes'),L('El riesgo principal es la combustión explosiva.','The main risk is explosive combustion.')]]}]},
{id:'u5',name:L('EPP y SCBA','PPE and SCBA'),lessons:[
 {id:'a',name:L('Estructura del EPP','PPE basics'),sk:L('EPP','PPE'),
  cards:[
   L('NFPA 1971: EPP para incendios estructurales. NFPA 1851: cuidado y mantenimiento del EPP. NFPA 1500: programa de seguridad y salud. NFPA 1975: ropa de trabajo. NFPA 1977: EPP forestal.','NFPA 1971: structural firefighting PPE. NFPA 1851: PPE care and maintenance. NFPA 1500: safety and health program. NFPA 1975: station work wear. NFPA 1977: wildland PPE.'),
   L('La chaqueta estructural tiene tres capas: capa exterior, barrera de humedad y barrera térmica. Quitar el forro compromete su diseño y aumenta el riesgo de lesiones o muerte.','The structural jacket has three layers: outer shell, moisture barrier and thermal barrier. Removing the liner compromises the design and raises the risk of injury or death.'),
   L('Orden de colocación (hoja 5-1): botas, pantalón y tirantes; monja o capucha; chaquetón; casco con correa de la barbilla; guantes.','Donning order (sheet 5-1): boots, pants and suspenders; hood; coat; helmet with chin strap; gloves.')],
  ex:[
   {s:'EPP',t:'ma',q:L('Une cada norma NFPA con lo que regula.','Match each NFPA standard with what it covers.'),pairs:[
    [L('NFPA 1971','NFPA 1971'),L('EPP para incendios estructurales','Structural firefighting PPE')],[L('NFPA 1851','NFPA 1851'),L('Cuidado y mantenimiento del EPP','PPE care and maintenance')],[L('NFPA 1981','NFPA 1981'),L('SCBA de circuito abierto','Open-circuit SCBA')],[L('NFPA 1982','NFPA 1982'),L('Dispositivos PASS','PASS devices')]],e:L('1971 diseña el EPP, 1851 lo cuida, 1981 cubre el SCBA y 1982 el PASS.','1971 covers PPE design, 1851 its care, 1981 the SCBA and 1982 the PASS.')},
   {s:'EPP',t:'mc',q:L('¿Qué tres capas debe tener una chaqueta estructural según NFPA 1971?','Which three layers must a structural jacket have under NFPA 1971?'),c:1,o:[
    [L('Capa exterior, capa reflectiva y barrera química','Outer shell, reflective layer and chemical barrier'),L('Las capas exigidas son otras; lo reflectivo es una cinta, no una capa.','The required layers are different; reflective trim is tape, not a layer.')],
    [L('Capa exterior, barrera de humedad y barrera térmica','Outer shell, moisture barrier and thermal barrier'),L('Correcto: las tres atrapan aire aislante y frenan el calor.','Correct: all three trap insulating air and slow heat.')],
    [L('Capa exterior y barrera térmica; la de humedad es opcional','Outer shell and thermal barrier; moisture is optional'),L('Las tres capas son obligatorias.','All three layers are required.')],
    [L('Capa exterior y forro de algodón removible','Outer shell and removable cotton liner'),L('El forro no es removible: quitarlo compromete la protección.','The liner is not removable: removing it compromises protection.')]]},
   {s:'EPP',t:'or',q:L('Ordena la colocación del EPP (hoja 5-1).','Put donning the PPE in order (sheet 5-1).'),items:[L('Botas, pantalón y tirantes','Boots, pants and suspenders'),L('Monja o capucha','Hood'),L('Chaquetón','Coat'),L('Casco con correa de la barbilla','Helmet with chin strap'),L('Guantes','Gloves')],e:L('Se empieza por botas y pantalón y se termina con casco y guantes; la capucha va antes del chaquetón.','Start with boots and pants and finish with helmet and gloves; the hood goes on before the coat.')},
   {s:'EPP',t:'mc',q:L('Un compañero quiere quitar el forro de su chaqueta porque siente calor. ¿Qué es correcto?','A teammate wants to remove the liner of his jacket because he feels hot. What is correct?'),c:3,o:[
    [L('Permitirlo solo en incendios pequeños y controlados','Allow it only at small, controlled fires'),L('El riesgo de quemadura existe en cualquier incendio.','Burn risk exists at any fire.')],
    [L('Permitirlo si usa dos camisetas','Allow it if he wears two shirts'),L('La ropa interior no sustituye las barreras de la chaqueta.','Undershirts do not replace the jacket barriers.')],
    [L('Permitirlo si coserá una cinta reflectiva','Allow it if he sews on reflective tape'),L('La cinta no reemplaza la barrera de humedad ni la térmica.','Tape does not replace the moisture or thermal barrier.')],
    [L('No: compromete su diseño y su protección','No: it compromises its design and protection'),L('Correcto: se usa completa, con todas sus capas.','Correct: it is worn complete, with all layers.')]]}]},
 {id:'b',name:L('SCBA y atmósferas','SCBA and atmospheres'),sk:L('SCBA','SCBA'),
  cards:[
   L('El SCBA se usa en atmósferas IDLH (inmediatamente peligrosas para la vida y la salud) o potencialmente IDLH. También en la revisión posterior al incendio.','Use the SCBA in IDLH atmospheres (immediately dangerous to life and health) or potentially IDLH ones. Also during post-fire overhaul.'),
   L('El PASS suena si el bombero está inmóvil más de 30 segundos o si presiona el botón de emergencia. La alarma de baja presión suena cuando queda cerca del 35 % del aire.','The PASS sounds if the firefighter is motionless for more than 30 seconds or presses the emergency button. The low-air alarm sounds at about 35 % of the air supply.'),
   L('Hoja 5-5 (inspección): cilindro lleno a más de 90 %; abrir la válvula lento y escuchar la alarma; revisar fugas; manómetros con lecturas similares. Retiro (5-4): aflojar correas, cerrar válvula, purgar, apagar el PASS.','Sheet 5-5 (inspection): cylinder more than 90 % full; open the valve slowly and listen for the alarm; check for leaks; gauges with similar readings. Removal (5-4): loosen straps, close valve, bleed, turn off the PASS.')],
  ex:[
   {s:'SCBA',t:'mc',q:L('¿Después de cuánto tiempo inmóvil suena el dispositivo PASS?','After how long motionless does the PASS device sound?'),c:1,o:[
    [L('Después de 10 segundos','After 10 seconds'),L('Es demasiado corto; daría falsas alarmas.','Too short; it would give false alarms.')],
    [L('Más de 30 segundos','More than 30 seconds'),L('Correcto: también suena al presionar el botón de emergencia.','Correct: it also sounds when the emergency button is pressed.')],
    [L('Después de 60 segundos','After 60 seconds'),L('Es más tiempo del que indica el texto.','That is longer than the text says.')],
    [L('Después de 2 minutos','After 2 minutes'),L('Retrasaría demasiado la ayuda a un bombero en peligro.','It would delay help to a firefighter in danger for too long.')]]},
   {s:'SCBA',t:'mc',q:L('¿Qué es una atmósfera IDLH?','What is an IDLH atmosphere?'),c:2,o:[
    [L('Cualquier ambiente con temperatura mayor de 38 °C','Any environment with a temperature above 38 °C'),L('IDLH no se define solo por temperatura.','IDLH is not defined by temperature alone.')],
    [L('Una atmósfera con humo visible','An atmosphere with visible smoke'),L('Puede ser IDLH sin humo visible (por ejemplo CO).','It can be IDLH with no visible smoke (for example CO).')],
    [L('Inmediatamente peligrosa para la vida y la salud','Immediately dangerous to life and health'),L('Correcto: exige protección respiratoria.','Correct: it requires respiratory protection.')],
    [L('Un ambiente con menos de 21 % de oxígeno','An environment with less than 21 % oxygen'),L('La deficiencia empieza bajo 19,5 %; 21 % es aire normal.','Deficiency starts below 19.5 %; 21 % is normal air.')]]},
   {s:'SCBA',t:'or',q:L('Ordena el retiro del SCBA (hoja 5-4).','Put SCBA removal in order (sheet 5-4).'),items:[L('Aflojar correas y retirar el equipo','Loosen straps and remove the unit'),L('Cerrar completamente la válvula del cilindro','Fully close the cylinder valve'),L('Purgar el aire de las mangueras','Bleed the air from the hoses'),L('Reiniciar o apagar el PASS','Reset or turn off the PASS'),L('Verificar presión y reemplazar o rellenar','Check pressure and replace or refill')],e:L('Primero se quita el equipo, luego se cierra y purga el aire, se apaga el PASS y por último se verifica el cilindro.','First remove the unit, then close and bleed the air, turn off the PASS and finally check the cylinder.')},
   {s:'SCBA',t:'mc',q:L('En la inspección, al abrir la válvula del cilindro, ¿qué debe comprobar?','During inspection, when you open the cylinder valve, what should you check?'),c:0,o:[
    [L('Que funcione la alarma y no haya fugas de aire','That the alarm works and there are no air leaks'),L('Correcto: abrir lento, escuchar la alarma y revisar fugas.','Correct: open slowly, listen for the alarm and check for leaks.')],
    [L('Que se escuche un silbido continuo de aire al abrir','That a continuous hiss of air is heard on opening'),L('Un silbido continuo es una fuga: se ajusta o se retira de servicio.','A continuous hiss is a leak: tighten it or take it out of service.')],
    [L('Que el cilindro tenga exactamente 100 %','That the cylinder reads exactly 100 %'),L('La hoja pide más de 90 %, no un valor exacto.','The sheet asks for more than 90 %, not an exact value.')],
    [L('Que el PASS se pruebe solo al final','That the PASS is tested only at the end'),L('El PASS también se escucha al abrir y se prueba en todas sus modalidades.','The PASS is also heard on opening and tested in all modes.')]]}]}],
check:[
 {s:'SCBA',t:'mc',q:L('Según tu hoja de habilidades, ¿qué nivel debe tener el cilindro antes de colocar el SCBA?','According to your skill sheet, what level should the cylinder have before donning the SCBA?'),c:2,o:[
  [L('Al menos 50 %','At least 50 %'),L('Es demasiado poco para entrar a una atmósfera IDLH.','Too low to enter an IDLH atmosphere.')],
  [L('Exactamente 100 %','Exactly 100 %'),L('La hoja pide más de 90 %, no un valor exacto.','The sheet says more than 90 %, not an exact value.')],
  [L('Más de 90 %','More than 90 %'),L('Correcto: es el nivel indicado en las hojas 5-2 y 5-5.','Correct: this is the level stated on sheets 5-2 and 5-5.')],
  [L('Al menos 75 %','At least 75 %'),L('La hoja indica un nivel mayor.','The sheet states a higher level.')]]},
 {s:'SCBA',t:'mc',q:L('¿Cerca de qué porcentaje del aire suena la alarma de baja presión?','At about what percentage of the air supply does the low-air alarm sound?'),c:1,o:[
  [L('10 %','10 %'),L('Dejaría muy poco aire para salir.','It would leave too little air to exit.')],
  [L('35 %','35 %'),L('Correcto: es el valor que indica el texto.','Correct: this is the value the text gives.')],
  [L('50 %','50 %'),L('Es más alto de lo que indica el texto.','That is higher than the text says.')],
  [L('25 %','25 %'),L('El texto indica 35 %.','The text says 35 %.')]]},
 {s:'SCBA',t:'mc',q:L('Se controló el fuego y empieza la revisión posterior. ¿Qué protección respiratoria usa?','The fire is controlled and overhaul begins. What respiratory protection do you use?'),c:3,o:[
  [L('Ninguna, porque ya no se ve humo','None, because smoke is no longer visible'),L('Pueden quedar gases tóxicos sin humo visible.','Toxic gases can remain with no visible smoke.')],
  [L('Una mascarilla desechable de partículas','A disposable particulate mask'),L('No protege contra gases como el CO.','It does not protect against gases like CO.')],
  [L('Solo mientras haya llamas','Only while flames are present'),L('El peligro continúa después de apagar las llamas.','The hazard continues after flames are out.')],
  [L('SCBA','SCBA'),L('Correcto: el texto recomienda SCBA durante la revisión posterior.','Correct: the text recommends SCBA during overhaul.')]]}]}
];
