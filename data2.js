// Batch 3: units 6-8, plus extra practice questions (pools) for units 1-8.
// mc option = [Spanish, English, why-ES, why-EN]; pairs = [[es,en],[es,en]]
const Q=(s,qe,qn,c,o)=>({s,t:'mc',q:[qe,qn],c,o:o.map(x=>[[x[0],x[1]],[x[2],x[3]]])});
const OR=(s,qe,qn,items,ee,en)=>({s,t:'or',q:[qe,qn],items,e:[ee,en]});
const MA=(s,qe,qn,pairs,ee,en)=>({s,t:'ma',q:[qe,qn],pairs,e:[ee,en]});
UNITS.push(
{id:'u6',name:L('Extintores portátiles','Portable extinguishers'),lessons:[
 {id:'a',name:L('Clases de fuego y agentes','Fire classes and agents'),
  cards:[
   L('Hay cinco clases de fuego y de extintor: A (combustibles ordinarios), B (líquidos y gases inflamables), C (equipos eléctricos energizados), D (metales combustibles) y K (aceites de cocina).','There are five fire and extinguisher classes: A (ordinary combustibles), B (flammable liquids and gases), C (energized electrical equipment), D (combustible metals) and K (cooking oils).'),
   L('Clase B: CO₂, polvo químico seco y espuma de clase B. Clase C: agentes que no conducen electricidad; el agua no se usa hasta cortar la energía. Clase D: solo agentes de clase D; el agua causa una reacción violenta.','Class B: CO₂, dry chemical and class B foam. Class C: non-conductive agents; water is not used until power is cut. Class D: only class D agents; water causes a violent reaction.'),
   L('Clase K: funciona por saponificación, una espuma jabonosa que elimina el oxígeno. Una clasificación 4-A 20-B:C significa que apaga un fuego clase A cuatro veces mayor que un 1-A y un clase B veinte veces mayor que un 1-B.','Class K: works by saponification, a soapy foam that removes oxygen. A 4-A 20-B:C rating means it puts out a class A fire four times larger than a 1-A and a class B fire twenty times larger than a 1-B.')],
  ex:[
   MA('Clases de fuego','Une cada clase de fuego con su combustible.','Match each fire class with its fuel.',[[['Clase A','Class A'],['Combustibles ordinarios','Ordinary combustibles']],[['Clase B','Class B'],['Líquidos inflamables','Flammable liquids']],[['Clase C','Class C'],['Equipos eléctricos energizados','Energized electrical equipment']],[['Clase D','Class D'],['Metales combustibles','Combustible metals']],[['Clase K','Class K'],['Aceites de cocina','Cooking oils']]],'Cada letra se asocia con un tipo de combustible distinto.','Each letter is tied to a different type of fuel.'),
   Q('Clases de fuego','Un motor eléctrico energizado se incendia. ¿Qué agente no debes usar hasta cortar la energía?','An energized electric motor is on fire. Which agent must you not use until power is cut?',1,[
    ['Un agente no conductor para clase C','A non-conductive class C agent','Los agentes de clase C están hechos para este fuego.','Class C agents are made for this fire.'],
    ['Agua o agentes a base de agua','Water or water-based agents','Correcto: conducen la corriente eléctrica.','Correct: they conduct electric current.'],
    ['CO₂ con corneta de descarga','CO₂ with a discharge horn','El CO₂ no es conductor, aunque la corneta acumula carga estática.','CO₂ is not conductive, although the horn builds static charge.'],
    ['Polvo químico seco clase C','Class C dry chemical','Es un agente no conductor apto para clase C.','It is a non-conductive agent suitable for class C.']]),
   Q('Clases de fuego','Hay un fuego en virutas de magnesio. ¿Qué extintor usas?','There is a fire in magnesium shavings. Which extinguisher do you use?',2,[
    ['Agua a presión de un extintor clase A','Pressurized water from a class A extinguisher','El agua hace que el fuego reaccione violentamente.','Water makes the fire react violently.'],
    ['Espuma a base de agua','Water-based foam','La espuma a base de agua también reacciona con el metal ardiendo.','Water-based foam also reacts with burning metal.'],
    ['Uno de polvo seco para clase D','A dry powder unit for class D','Correcto: solo se usan extintores clasificados para clase D.','Correct: only extinguishers rated for class D are used.'],
    ['Uno de CO₂ clasificado para clase B y C','A CO₂ unit rated for class B and C','No tiene potencial de extinción para metales.','It has no extinguishing rating for metals.']]),
   Q('Clases de fuego','¿Cómo actúa un extintor de clase K en aceite de cocina?','How does a class K extinguisher work on cooking oil?',0,[
    ['Forma una espuma jabonosa que elimina el oxígeno','It forms a soapy foam that removes oxygen','Correcto: ese proceso se llama saponificación.','Correct: that process is called saponification.'],
    ['Enfría el aceite con agua hasta bajo su ignición','It cools the oil below ignition with water','Agregar agua a aceite caliente no es el mecanismo de este extintor.','Adding water to hot oil is not this extinguisher’s mechanism.'],
    ['Interrumpe la reacción en cadena como el polvo seco','It stops the chain reaction like dry chemical','Ese es el mecanismo del polvo químico seco.','That is the mechanism of dry chemical.'],
    ['Diluye el aceite hasta que no arda','It dilutes the oil until it cannot burn','No diluye el aceite; sofoca la superficie.','It does not dilute the oil; it smothers the surface.']])]},
 {id:'b',name:L('Cómo usar un extintor','Using an extinguisher'),
  cards:[
   L('Método HALE: Hale el pasador, Apunte la boquilla a la base del fuego, Libere el agente (primero una ráfaga corta de prueba y luego continuo) y Envuelva el fuego barriendo de lado a lado.','HALE method (from the Spanish words): pull the pin, aim at the base of the fire, release the agent (a short test burst first, then continuous) and sweep the fire side to side.'),
   L('Acércate con el viento a tu espalda y lleva el extintor en posición vertical. Antes, identifica la clase de fuego y una ruta de evacuación segura. Al terminar, aléjate y etiqueta el extintor para recargarlo.','Approach with the wind at your back and carry the extinguisher upright. First identify the fire class and a safe escape route. Afterward, back away and tag the extinguisher for recharge.'),
   L('Los extintores de CO₂ sirven mejor en clases B y C; su alcance es corto y el viento dispersa el agente. La corneta acumula carga estática: no la toques hasta que se disipe.','CO₂ extinguishers work best on classes B and C; their reach is short and wind scatters the agent. The horn builds static charge: do not touch it until it dissipates.')],
  ex:[
   OR('Uso del extintor','Ordena el uso de un extintor (hoja 6-1).','Put extinguisher use in order (sheet 6-1).',[['Identifica la clase de fuego','Identify the fire class'],['Identifica una ruta de evacuación segura','Identify a safe escape route'],['Hala el seguro','Pull the pin'],['Apunta la boquilla a la base del fuego','Aim the nozzle at the base of the fire'],['Barre lentamente de lado a lado','Sweep slowly side to side']],'Primero evalúas el fuego y tu salida, luego operas el extintor y barres.','First you assess the fire and your exit, then you operate the extinguisher and sweep.'),
   MA('Uso del extintor','Une cada letra de HALE con su acción.','Match each HALE letter with its action.',[[['H','P'],['Halar el pasador o seguro','Pull the pin or seal']],[['A','A'],['Apuntar a la base del fuego','Aim at the base of the fire']],[['L','L'],['Liberar el agente','Let go of the agent']],[['E','E'],['Envolver el fuego barriendo','Envelop the fire by sweeping']]],'HALE resume el orden de operación del extintor.','HALE sums up the order of operating the extinguisher.'),
   Q('Uso del extintor','¿Desde qué posición te acercas a un fuego pequeño con un extintor?','From which position do you approach a small fire with an extinguisher?',3,[
    ['Con el viento de frente para sentir hacia dónde va','With the wind in your face to feel where it goes','El viento de frente te lleva el calor y el humo.','A headwind carries heat and smoke at you.'],
    ['Desde el lado donde el humo es más denso','From the side where smoke is thickest','Es el lugar con peor visibilidad y más gases.','It is where visibility is worst and gases are thickest.'],
    ['Desde cualquier lado, mientras sea rápido','From any side, as long as it is quick','La posición respecto al viento importa para tu seguridad.','Your position relative to the wind matters for your safety.'],
    ['Con el viento a tu espalda','With the wind at your back','Correcto: el calor y el humo se alejan de ti.','Correct: heat and smoke are carried away from you.']]),
   Q('Uso del extintor','Acabas de descargar un extintor de CO₂. ¿Qué precaución tomas con la corneta?','You just discharged a CO₂ extinguisher. What precaution do you take with the horn?',1,[
    ['La sujetas con firmeza para que no se mueva','You hold it firmly so it does not move','Puede darte una descarga eléctrica por la carga estática.','It can shock you because of static charge.'],
    ['No la tocas hasta que se disipe la carga','You do not touch it until the charge dissipates','Correcto: tocarla antes puede causar una descarga eléctrica.','Correct: touching it sooner can cause an electric shock.'],
    ['La mojas con agua para enfriarla','You wet it to cool it','El problema es la carga estática, no el calor.','The problem is static charge, not heat.'],
    ['La giras hacia ti para revisarla','You turn it toward yourself to check it','Nunca se apunta a una persona.','It is never pointed at a person.']])]}],
check:[
 Q('Clases de fuego','Un extintor está clasificado 4-A 20-B:C. ¿Qué significa la parte 4-A?','An extinguisher is rated 4-A 20-B:C. What does the 4-A part mean?',1,[
  ['Apaga un fuego clase A del tamaño de uno 1-A','It puts out a class A fire the size of a 1-A','Eso sería 1-A; el 4 multiplica el tamaño.','That would be 1-A; the 4 multiplies the size.'],
  ['Apaga un fuego clase A cuatro veces mayor que 1-A','It puts out a class A fire four times larger than 1-A','Correcto: el número multiplica el potencial.','Correct: the number multiplies the rating.'],
  ['Funciona en cuatro clases de fuego','It works on four fire classes','El número no cuenta clases de fuego.','The number does not count fire classes.'],
  ['Dura cuatro minutos de descarga','It lasts four minutes of discharge','El tiempo de descarga es otro dato del extintor.','Discharge time is a different extinguisher spec.']]),
 Q('Uso del extintor','¿Hacia dónde apuntas la boquilla del extintor?','Where do you aim the extinguisher nozzle?',2,[
  ['A las llamas más altas','At the tallest flames','Las llamas no son el combustible.','Flames are not the fuel.'],
  ['Al centro del humo','At the center of the smoke','El humo no es el combustible que arde.','Smoke is not the fuel that is burning.'],
  ['A la base del fuego','At the base of the fire','Correcto: ahí está el combustible.','Correct: that is where the fuel is.'],
  ['Al techo para enfriar los gases','At the ceiling to cool the gases','Eso es una técnica de manguera, no de extintor.','That is a hose technique, not an extinguisher one.']]),
 Q('Clases de fuego','¿Qué clase de fuego involucra líquidos inflamables y gases?','Which fire class involves flammable liquids and gases?',3,[
  ['Clase A','Class A','Son combustibles ordinarios como madera y papel.','Those are ordinary combustibles like wood and paper.'],
  ['Clase C','Class C','Son equipos eléctricos energizados.','Those are energized electrical equipment.'],
  ['Clase D','Class D','Son metales combustibles.','Those are combustible metals.'],
  ['Clase B','Class B','Correcto: líquidos y gases inflamables.','Correct: flammable liquids and gases.']])]},
{id:'u7',name:L('Cuerdas y nudos','Ropes and knots'),lessons:[
 {id:'a',name:L('Cuerdas y cintas','Ropes and webbing'),
  cards:[
   L('La cuerda de seguridad de vida sostiene o rescata personas y cumple NFPA 1983. La cuerda utilitaria sirve para tareas generales y nunca para soportar personas.','Life safety rope supports or rescues people and meets NFPA 1983. Utility rope is for general tasks and never for supporting people.'),
   L('Kernmantle: el núcleo lleva la carga (cerca del 75 % de la resistencia) y la cubierta lo protege. Trenzado doble: funda y núcleo trenzado comparten la carga.','Kernmantle: the core carries the load (about 75 % of strength) and the sheath protects it. Double braid: the cover and braided core share the load.'),
   L('Inspecciona la cuerda después de cada uso y, si no se usa, al menos una vez al año, y registra todo en su ficha. Retira de servicio la cuerda de vida con carga de impacto o que falle la inspección.','Inspect rope after each use and, if unused, at least once a year, and record it on its log. Remove life safety rope from service if it took an impact load or fails inspection.')],
  ex:[
   Q('Cuerdas','Necesitas bajar a una persona por un borde. ¿Qué cuerda usas?','You need to lower a person over an edge. Which rope do you use?',0,[
    ['Una cuerda de seguridad de vida','A life safety rope','Correcto: está diseñada para sostener personas.','Correct: it is designed to support people.'],
    ['Una cuerda utilitaria en buen estado','A utility rope in good condition','Nunca se usa para soportar personas.','It is never used to support people.'],
    ['Una cuerda utilitaria doblada para más resistencia','A utility rope doubled for strength','Doblarla no la convierte en cuerda de vida.','Doubling it does not make it a life safety rope.'],
    ['Cualquier cuerda sintética gruesa','Any thick synthetic rope','El grosor no la certifica para soportar personas.','Thickness does not certify it to support people.']]),
   Q('Cuerdas','¿Qué parte de la resistencia total de una cuerda kernmantle aporta el núcleo?','What part of a kernmantle rope’s total strength does the core provide?',2,[
    ['Alrededor del 25 %','About 25 %','Es mucho menos de lo que aporta el núcleo.','That is far less than the core provides.'],
    ['Alrededor del 50 %','About 50 %','El núcleo aporta más que eso.','The core provides more than that.'],
    ['Alrededor del 75 %','About 75 %','Correcto: la cubierta aporta el resto.','Correct: the sheath provides the rest.'],
    ['El 100 %','100 %','La cubierta también aporta resistencia.','The sheath also contributes strength.']]),
   Q('Cuerdas','¿Cuándo se inspecciona una cuerda?','When is a rope inspected?',1,[
    ['Solo cuando parece dañada o desgastada a simple vista','Only when it looks visibly damaged or worn','Se inspecciona siempre, también cuando parece estar bien.','It is always inspected, even when it looks fine.'],
    ['Después de cada uso y al menos una vez al año','After each use and at least yearly','Correcto: y se documenta en la ficha de la cuerda.','Correct: and it is documented on the rope’s log.'],
    ['Cada cinco años en una revisión del fabricante','Every five years in a manufacturer review','Es un intervalo demasiado largo.','That interval is far too long.'],
    ['Solo antes de un entrenamiento','Only before a training','La inspección es después de cada uso, no solo en entrenamientos.','Inspection follows every use, not just trainings.']]),
   Q('Cuerdas','Una cuerda de seguridad de vida sufrió una carga de impacto, pero se ve intacta. ¿Qué haces?','A life safety rope took an impact load but looks fine. What do you do?',3,[
    ['Sigo usándola porque se ve bien','Keep using it because it looks fine','La carga de impacto no se detecta en las inspecciones normales.','Impact loads are not detected in routine inspections.'],
    ['La lavo y la vuelvo a usar como cuerda de vida','Wash it and reuse it as life safety rope','Lavarla no elimina el daño por impacto.','Washing does not remove impact damage.'],
    ['Uso solo la mitad de su carga','Use only half its load','No hay una carga segura para una cuerda con impacto.','There is no safe load for a rope that took an impact.'],
    ['La retiro del servicio','Remove it from service','Correcto: una carga de impacto es motivo de retiro.','Correct: an impact load is grounds for removal.']])]},
 {id:'b',name:L('Nudos y izado','Knots and hoisting'),
  cards:[
   L('Nudo simple de seguridad: remate del extremo. Ballestrinque: fijar la cuerda a un tubo o poste. Figura ocho: lazo de anclaje. Figura ocho con gaza: lazo más grande para conectar equipos. Nudo de agua: unir cinta plana.','Overhand safety knot: finishes the end. Clove hitch: attaches rope to a pipe or post. Figure eight: anchor loop. Figure eight on a bight: a larger loop to connect equipment. Water knot: joins flat webbing.'),
   L('Izar un hacha (hoja 7-9): ballestrinque, deslizarlo hasta la cabeza, una vuelta a la cabeza alineando la cuerda con el mango, y medios ballestrinques a la mitad y al final del mango.','Hoisting an axe (sheet 7-9): clove hitch, slide it to the head, a turn around the head with the rope along the handle, and half hitches at mid-handle and at the end.'),
   L('Izar manguera seca (7-12): dobla el extremo de la boquilla 1,5 m sobre la línea, haz un ballestrinque en la punta de la boquilla y un medio ballestrinque a la mitad del doblez. Para una escalera, haz una lazada grande con figura ocho con gaza.','Hoisting dry hose (7-12): fold the nozzle end 1.5 m over the line, tie a clove hitch around the nozzle tip and a half hitch at the middle of the fold. For a ladder, make a large loop with a figure eight on a bight.')],
  ex:[
   MA('Nudos','Une cada nudo con su uso.','Match each knot with its use.',[[['Nudo simple de seguridad','Overhand safety knot'],['Remate del extremo de la cuerda','Finishes the rope end']],[['Ballestrinque','Clove hitch'],['Fijar a un tubo o poste','Attach to a pipe or post']],[['Figura ocho','Figure eight'],['Lazo de anclaje','Anchor loop']],[['Figura ocho con gaza','Figure eight on a bight'],['Lazo grande para conectar equipo','Large loop to connect equipment']],[['Nudo de agua','Water knot'],['Unir cinta plana','Join flat webbing']]],'Cada nudo resuelve una necesidad distinta.','Each knot solves a different need.'),
   OR('Nudos','Ordena cómo izar un hacha (hoja 7-9).','Put hoisting an axe in order (sheet 7-9).',[['Haz un ballestrinque','Tie a clove hitch'],['Deslízalo por el mango hasta la cabeza','Slide it along the handle to the head'],['Da una vuelta a la cabeza y alinea la cuerda con el mango','Make a turn around the head and align the rope with the handle'],['Haz un medio ballestrinque a la mitad del mango','Tie a half hitch at mid-handle'],['Haz un medio ballestrinque al final del mango','Tie a half hitch at the end of the handle']],'El ballestrinque va primero y los medios ballestrinques aseguran el mango antes de izar.','The clove hitch goes first and the half hitches secure the handle before hoisting.'),
   Q('Nudos','Al izar una manguera seca, ¿dónde haces el medio ballestrinque?','When hoisting dry hose, where do you tie the half hitch?',2,[
    ['En el acople hembra','At the female coupling','El nudo no se coloca en el acople.','The knot is not placed on the coupling.'],
    ['Alrededor de la punta de la boquilla','Around the nozzle tip','Ahí va el ballestrinque, no el medio ballestrinque.','The clove hitch goes there, not the half hitch.'],
    ['A la mitad del doblez','At the middle of the fold','Correcto: asegura el doblez de 1,5 m.','Correct: it secures the 1.5 m fold.'],
    ['Al final de la manguera','At the far end of the hose','No se hace en el extremo opuesto.','It is not tied at the opposite end.']]),
   Q('Nudos','¿Qué nudo usas para hacer la lazada grande al izar una escalera?','Which knot makes the large loop when hoisting a ladder?',0,[
    ['Figura ocho con gaza','Figure eight on a bight','Correcto: da una lazada grande que se coloca en la escalera.','Correct: it gives a large loop that goes onto the ladder.'],
    ['Nudo de agua','Water knot','Se usa para unir cinta plana.','It is used to join flat webbing.'],
    ['Nudo simple de seguridad','Overhand safety knot','Solo remata un extremo.','It only finishes an end.'],
    ['Medio ballestrinque','Half hitch','Aprieta alrededor de un objeto, no forma una lazada grande.','It cinches around an object, it does not form a large loop.']])]}],
check:[
 Q('Nudos','¿Para qué dejas suficiente cuerda al izar una pértiga?','Why do you leave enough rope when hoisting a pike pole?',1,[
  ['Para amarrar la pértiga al camión','To tie the pole to the truck','No se amarra al camión.','It is not tied to the truck.'],
  ['Para una línea de viento','For a tag line','Correcto: guía la pértiga durante el izado.','Correct: it guides the pole during the hoist.'],
  ['Para hacer el nudo de agua','To tie a water knot','El nudo de agua es para cinta plana.','The water knot is for flat webbing.'],
  ['Para probar la cuerda','To test the rope','No es el propósito de la cuerda sobrante.','That is not the purpose of the extra rope.']]),
 Q('Cuerdas','¿En qué se diferencia la trenza doble de la kernmantle?','How does double braid differ from kernmantle?',3,[
  ['No tiene cubierta exterior','It has no outer cover','Sí tiene funda exterior.','It does have an outer cover.'],
  ['Su núcleo lleva toda la carga','Its core carries all the load','Eso describe a la kernmantle.','That describes kernmantle.'],
  ['Solo se hace con fibra natural','It is made only of natural fiber','Se fabrica con fibras sintéticas.','It is made of synthetic fibers.'],
  ['Funda y núcleo comparten la carga','Cover and core share load','Correcto: no tienen funciones separadas.','Correct: they have no separate roles.']]),
 Q('Cuerdas','¿Para qué se usan las cintas en el servicio de bomberos?','What are webbing straps used for in the fire service?',0,[
  ['Asegurar equipo, inmovilizar víctimas o marcar rutas','Securing equipment, immobilizing victims or marking routes','Correcto: también sirven en rescate técnico.','Correct: they also serve in technical rescue.'],
  ['Solo para sustituir la cuerda de seguridad de vida','Only to replace life safety rope','Son una herramienta aparte.','They are a separate tool.'],
  ['Solo para remolcar vehículos','Only to tow vehicles','No es su uso en bomberos.','That is not their use in the fire service.'],
  ['Solo para sujetar mangueras al camión','Only to fasten hose to the truck','Tienen más usos que ese.','They have more uses than that.']])]},
{id:'u8',name:L('Escaleras portátiles','Ground ladders'),lessons:[
 {id:'a',name:L('Tipos y partes','Types and parts'),
  cards:[
   L('Larguero: parte principal que soporta los peldaños. Zapata: base giratoria, a menudo de caucho. Driza: cuerda que iza la sección corrediza. Polea: rueda por donde corre la driza. Trinquete: asegura la sección extendida.','Rail (beam): main part that supports the rungs. Foot (shoe): pivoting base, often rubber. Halyard: rope that raises the fly section. Pulley: wheel the halyard runs through. Pawl: locks the extended section.'),
   L('La escalera sencilla sirve para acceso rápido en estructuras bajas. La de extensión alcanza alturas variables. La de techo tiene ganchos plegables en la punta para apoyarse sobre techos inclinados.','The straight ladder is for quick access to low structures. The extension ladder reaches variable heights. The roof ladder has folding hooks at the tip to rest on pitched roofs.'),
   L('NFPA 1931 regula el diseño de escaleras portátiles y NFPA 1932 su uso y pruebas. Se inspeccionan cada mes y después de cada uso, y se limpian tras cada uso o contaminación.','NFPA 1931 covers ground ladder design and NFPA 1932 covers use and testing. They are inspected monthly and after each use, and cleaned after each use or contamination.')],
  ex:[
   MA('Escaleras','Une cada parte con su función.','Match each part with its function.',[[['Larguero','Rail'],['Soporta los peldaños','Supports the rungs']],[['Zapata','Foot'],['Base giratoria de la escalera','Pivoting base of the ladder']],[['Driza','Halyard'],['Cuerda que iza la sección corrediza','Rope that raises the fly section']],[['Trinquete','Pawl'],['Asegura la sección extendida','Locks the extended section']],[['Polea','Pulley'],['Rueda por donde corre la driza','Wheel the halyard runs through']]],'Cada parte cumple una función distinta en la escalera.','Each part has a different function on the ladder.'),
   Q('Escaleras','¿Qué componentes tiene una escalera de extensión que no tiene una sencilla?','Which components does an extension ladder have that a straight ladder lacks?',3,[
    ['Zapatas, largueros y peldaños','Feet, rails and rungs','Todas las escaleras los tienen.','All ladders have them.'],
    ['Ganchos plegables en la punta de techo','Folding hooks at the roof-ladder tip','Esos son de la escalera de techo.','Those belong to the roof ladder.'],
    ['Peldaños y espuelas de tope en la base','Rungs and spurs at the base','Las escaleras sencillas también los tienen.','Straight ladders have them too.'],
    ['Polea, driza, trinquetes y secciones','Pulley, halyard, pawls and sections','Correcto: permiten ajustar la altura.','Correct: they let you adjust the height.']]),
   Q('Escaleras','¿Para qué sirve una escalera de techo?','What is a roof ladder for?',1,[
    ['Para llegar a ventanas de pisos altos','To reach upper-floor windows','Para eso se usa una escalera de extensión.','An extension ladder is used for that.'],
    ['Apoyarse sobre techos inclinados con sus ganchos','Resting on pitched roofs using its hooks','Correcto: los ganchos se afirman en la cumbrera.','Correct: the hooks set on the ridge.'],
    ['Para acceso rápido en estructuras de un piso','For quick access to one-story structures','Esa es la función de la escalera sencilla.','That is the straight ladder’s role.'],
    ['Para izar herramientas a la azotea','To hoist tools to the roof','No es su propósito.','That is not its purpose.']]),
   Q('Escaleras','¿Con qué frecuencia se inspeccionan las escaleras?','How often are ladders inspected?',0,[
    ['Cada mes y después de cada uso','Monthly and after each use','Correcto: se busca deformación, pernos sueltos y cuerda desgastada.','Correct: you look for deformation, loose bolts and worn rope.'],
    ['Una vez al año, en inspección anual','Once a year, in an annual inspection','Es un intervalo demasiado largo.','That interval is too long.'],
    ['Solo si se cae o se golpea','Only if dropped or struck','Se inspeccionan de forma regular.','They are inspected on a regular schedule.'],
    ['Cada cinco años por el fabricante','Every five years by the manufacturer','Es un intervalo demasiado largo.','That interval is too long.']])]},
 {id:'b',name:L('Uso seguro','Safe use'),
  cards:[
   L('El ángulo correcto es de unos 75 grados (relación 1:4). La escalera debe sobrepasar el borde del techo o ventana por 3 a 5 peldaños.','The correct angle is about 75 degrees (1:4 ratio). The ladder must extend 3 to 5 rungs above the roof edge or window.'),
   L('Mantén 3 m (10 pies) de distancia de líneas eléctricas. Se asegura por el pie (otro bombero o herramienta) o con amarres. Sube de frente, con tres puntos de contacto y sin cargar objetos pesados.','Keep 3 m (10 ft) from power lines. Secure it by footing (another firefighter or a tool) or with ties. Climb facing the ladder, with three points of contact and not carrying heavy objects.'),
   L('Transporte con un bombero (hoja 8-2): inspecciona el terreno, párate en el punto de carga, arrodíllate a un lado, agarra un larguero y coloca la escalera sobre el hombro.','One-firefighter carry (sheet 8-2): check the terrain, stand at the lift point, kneel to one side, grab a rail and place the ladder on your shoulder.')],
  ex:[
   Q('Uso de escaleras','¿Qué ángulo es el correcto para subir por una escalera portátil?','What angle is correct for climbing a ground ladder?',1,[
    ['45 grados','45 degrees','Es demasiado inclinada hacia afuera y resbalaría.','It is too shallow and would slide.'],
    ['75 grados aproximadamente','About 75 degrees','Correcto: equivale a la relación 1:4.','Correct: it equals the 1:4 ratio.'],
    ['60 grados','60 degrees','Es menor al ángulo correcto.','It is less than the correct angle.'],
    ['90 grados, vertical','90 degrees, vertical','Una escalera vertical puede caer hacia atrás.','A vertical ladder can tip backward.']]),
   Q('Uso de escaleras','¿Cuántos peldaños debe sobresalir la escalera sobre el borde del techo o ventana?','How many rungs should the ladder extend above the roof edge or window?',2,[
    ['1 a 2 peldaños','1 to 2 rungs','Es muy poco para agarrarse al subir o bajar.','Too little to hold on to when climbing on or off.'],
    ['6 a 8 peldaños','6 to 8 rungs','Es más de lo indicado.','That is more than indicated.'],
    ['3 a 5 peldaños','3 to 5 rungs','Correcto: da seguridad al subir y bajar.','Correct: it gives safety when stepping on and off.'],
    ['10 peldaños','10 rungs','Es excesivo y desestabiliza la escalera.','That is excessive and destabilizes the ladder.']]),
   OR('Uso de escaleras','Ordena el transporte de una escalera con un bombero (hoja 8-2).','Put a one-firefighter ladder carry in order (sheet 8-2).',[['Inspecciona el terreno y el área de trabajo','Check the terrain and work area'],['Párate en el punto de carga cerca de la escalera','Stand at the lift point near the ladder'],['Arrodíllate a un lado','Kneel to one side'],['Agarra un larguero','Grab a rail'],['Coloca la escalera en el hombro y párate','Place the ladder on your shoulder and stand']],'Primero evalúas el terreno y luego cargas la escalera con la postura correcta.','First you assess the terrain and then lift the ladder with proper posture.'),
   Q('Uso de escaleras','¿Qué distancia mínima mantienes de líneas eléctricas energizadas al levantar una escalera?','What minimum distance do you keep from energized power lines when raising a ladder?',3,[
    ['1 m','1 m','Es menos que la distancia indicada.','It is less than the stated distance.'],
    ['1,5 m','1.5 m','Es menos que la distancia indicada.','It is less than the stated distance.'],
    ['2 m','2 m','Es menos que la distancia indicada.','It is less than the stated distance.'],
    ['3 m (10 pies)','3 m (10 ft)','Correcto: además se verifica que no haya líneas antes de levantarla.','Correct: you also check for lines before raising it.']])]}],
check:[
 OR('Uso de escaleras','Ordena el levantamiento de una escalera de extensión con un bombero (hoja 8-4).','Put raising an extension ladder with one firefighter in order (sheet 8-4).',[['Coloca la escalera acostada, perpendicular a la pared','Lay the ladder flat, perpendicular to the wall'],['Desliza para que ambas zapatas queden contra la pared','Slide so both feet are against the wall'],['Levanta la escalera y colócala plana contra la pared','Raise the ladder and place it flat against the wall'],['Jala la base para alejarla del edificio','Pull the base out from the building'],['Eleva la sección corrediza con la driza','Raise the fly section with the halyard']],'Se coloca, se levanta contra la pared, se aleja la base y se extiende con la driza.','You position it, raise it against the wall, pull out the base and extend it with the halyard.'),
 Q('Uso de escaleras','¿Cuáles son los dos métodos para asegurar una escalera?','What are the two methods for securing a ladder?',0,[
  ['Por el pie, o con amarres de cuerda o cinta al edificio','By footing, or with rope or webbing ties to the building','Correcto: ambos evitan que se mueva.','Correct: both keep it from moving.'],
  ['Con el peso de la herramienta en el peldaño superior','With tool weight on the top rung','Un peso arriba desestabiliza la escalera.','Weight at the top destabilizes the ladder.'],
  ['Apoyándola solo en la pared','Leaning it on the wall only','Eso no la asegura.','That does not secure it.'],
  ['Subiendo rápido para que no se mueva','Climbing fast so it does not move','Subir rápido no la asegura y es inseguro.','Climbing fast does not secure it and is unsafe.']]),
 Q('Uso de escaleras','¿Cómo subes una escalera portátil con seguridad?','How do you climb a ground ladder safely?',2,[
  ['De espaldas a la escalera para vigilar el entorno','With your back to the ladder to watch the area','Se sube de frente.','You climb facing the ladder.'],
  ['Con herramientas pesadas en una mano','With heavy tools in one hand','Una mano ocupada rompe los tres puntos de contacto.','An occupied hand breaks the three points of contact.'],
  ['De frente y con tres puntos de contacto','Facing it and with three points of contact','Correcto: sin apresurarte y sin objetos pesados en la mano.','Correct: without rushing and without heavy objects in hand.'],
  ['Corriendo para reducir el tiempo en la escalera','Running to cut time on the ladder','No se sube corriendo.','You do not climb running.']])]}
);
// ---- Extra practice questions per unit (used in Practice, quick review and later exams)
const POOLS={
u1:[
 Q('Organización','¿Cuál de estas es una división especializada del servicio de bomberos?','Which of these is a specialized fire service division?',0,[
  ['Materiales peligrosos','Hazardous materials','Correcto: junto con rescate técnico, buceo e investigación de incendios.','Correct: along with technical rescue, dive teams and fire investigation.'],
  ['Administración','Administration','Es un área funcional del departamento, no una división especializada.','It is a functional area of the department, not a specialized division.'],
  ['Mantenimiento','Maintenance','Es un área funcional del departamento.','It is a functional area of the department.'],
  ['Prevención','Prevention','Es un área funcional del departamento.','It is a functional area of the department.']]),
 Q('Organización','¿Qué hace un bombero I?','What does a Firefighter I do?',2,[
  ['Dirige las operaciones de la estación','Directs station operations','Eso corresponde a rangos superiores.','That belongs to higher ranks.'],
  ['Decide la estrategia del incidente','Decides the incident strategy','Eso lo decide el mando del incidente.','The incident commander decides that.'],
  ['Ejecuta tareas básicas bajo supervisión','Performs basic tasks under supervision','Correcto: incluye extinción, rescate y uso de herramientas.','Correct: it includes firefighting, rescue and tool use.'],
  ['Trabaja solo, sin supervisión','Works alone, unsupervised','Trabaja bajo supervisión directa.','Works under direct supervision.']]),
 MA('Seguridad','Une cada norma NFPA con el área del servicio que cubre.','Match each NFPA standard with the area of service it covers.',[[['NFPA 1710','NFPA 1710'],['Bomberos de carrera: organización y despacho','Career departments: organization and dispatch']],[['NFPA 1720','NFPA 1720'],['Respuesta de bomberos voluntarios','Volunteer fire department response']],[['NFPA 1620','NFPA 1620'],['Planeación pre-incidente','Pre-incident planning']],[['NFPA 5000','NFPA 5000'],['Códigos de construcción','Building codes']]],'Cada norma cubre un área distinta del servicio.','Each standard covers a different area of the service.'),
 Q('Seguridad','¿Qué es un sistema de contabilización de personal?','Which of these is a personnel accountability system?',1,[
  ['Una cámara termográfica','A thermal imaging camera','Sirve para ver calor, no para ubicar al personal.','It shows heat, not where personnel are.'],
  ['Etiquetas (tags) en un tablero','Tags on a board','Correcto: indican quién está y dónde.','Correct: they show who is there and where.'],
  ['El registro de combustible de la unidad','The unit fuel log','Es un control del vehículo, no del personal.','It tracks the vehicle, not personnel.'],
  ['La grabación de audio del despacho','The dispatch audio recording','Registra llamadas, no ubica al personal.','It records calls, it does not locate personnel.']]),
 Q('Seguridad','¿Qué pauta es correcta al usar equipos de iluminación en una emergencia?','Which guideline is correct when using lighting equipment at an emergency?',3,[
  ['Usar cualquier generador disponible','Use any available generator','Se usan generadores certificados.','Certified generators are used.'],
  ['Poner las luces en la ruta de paso','Place lights on the walking route','Las luces no deben crear obstáculos.','Lights must not create obstacles.'],
  ['Tender cables sobre superficies mojadas para ahorrar tiempo','Run cables over wet surfaces to save time','Eso aumenta el riesgo eléctrico.','That raises electrical risk.'],
  ['Verificar la integridad eléctrica y evitar cables mojados','Check electrical integrity and avoid wet cables','Correcto: también se colocan sin crear obstáculos.','Correct: they are also placed without creating obstacles.']]),
 Q('Organización','¿Qué es la autoridad competente (AHJ)?','What is the authority having jurisdiction (AHJ)?',0,[
  ['La que determina los servicios de la comunidad','The body that determines community services','Correcto: establece el servicio de bomberos.','Correct: it establishes the fire service.'],
  ['Una asociación nacional de jefes de bomberos','A national association of fire chiefs','No es el término AHJ.','That is not what AHJ means.'],
  ['Una agencia de seguros de edificios','A building insurance agency','No define los servicios de la comunidad.','It does not define community services.'],
  ['El comité de seguridad del departamento','The department safety committee','Es un órgano interno, no la autoridad competente.','It is an internal body, not the AHJ.']])],
u2:[
 Q('Radios','¿Qué canales se asignan para las comunicaciones del incidente?','Which channels are assigned for incident communications?',1,[
  ['Un único canal compartido por todo el personal del incidente','A single channel shared by all incident personnel','Se asignan canales por función.','Channels are assigned by function.'],
  ['Canales de comando, operaciones, apoyo y seguridad','Command, operations, support and safety channels','Correcto: ayudan a ordenar las comunicaciones.','Correct: they help organize communications.'],
  ['Un canal personal por cada bombero','A personal channel for each firefighter','No es el esquema de canales del departamento.','That is not the department’s channel scheme.'],
  ['Solo canales de despacho','Dispatch channels only','También se usan canales de comando, apoyo y seguridad.','Command, support and safety channels are also used.']]),
 Q('Radios','El ruido de la bomba impide oír tu transmisión. ¿Qué limitación es?','Pump noise keeps your transmission from being heard. What limitation is this?',3,[
  ['Zona muerta sin cobertura','Dead zone with no coverage','Una zona muerta corta la señal, no es ruido.','A dead zone cuts the signal; it is not noise.'],
  ['Falla del repetidor','Repeater failure','Una falla del repetidor corta la comunicación entre radios.','A repeater failure cuts communication between radios.'],
  ['Saturación del canal','Channel overload','Saturación es exceso de tráfico en el canal.','Overload is too much traffic on the channel.'],
  ['Ruido ambiental','Ambient noise','Correcto: dificulta escuchar y ser escuchado.','Correct: it makes hearing and being heard hard.']]),
 Q('Llamadas','¿Qué información debe obtener el despachador de una llamada de emergencia?','What information must the dispatcher get from an emergency call?',0,[
  ['El número de personas involucradas','The number of people involved','Correcto: junto con el tipo de emergencia, la ubicación y los riesgos.','Correct: along with the type of emergency, location and hazards.'],
  ['El nombre del dueño del inmueble','The property owner’s name','No es información crítica para el despacho.','It is not critical for dispatch.'],
  ['La compañía de seguros del lugar','The insurance company of the place','No es información crítica para el despacho.','It is not critical for dispatch.'],
  ['La opinión de quien llama sobre la causa','The caller’s opinion on the cause','No ayuda a despachar los recursos.','It does not help dispatch resources.']]),
 Q('Radios','Al empezar tu turno, la batería del radio está baja. ¿Qué haces?','At the start of your shift, the radio battery is low. What do you do?',2,[
  ['Lo uso y aviso cuando se apague','Use it and report when it dies','Una batería baja es causa de falla en plena emergencia.','A low battery causes failure during an emergency.'],
  ['Lo apago y uso señales con las manos','Turn it off and use hand signals','Se pierde la comunicación con el mando.','You lose communication with command.'],
  ['La cargo o cambio antes de operar','Charge or swap it before operating','Correcto: el radio debe estar en buen estado y cargado.','Correct: the radio must be in good condition and charged.'],
  ['Tomo el de un compañero sin avisar','Take a teammate’s radio without telling','Deja a otro sin radio y rompe la rendición de cuentas.','It leaves someone without a radio and breaks accountability.']]),
 Q('Radios','¿Cuál es un sistema de radio usado en las comunicaciones internas?','Which is a radio system used for internal communications?',1,[
  ['Un teléfono satelital personal','A personal satellite phone','No es un sistema de radio del departamento.','It is not a department radio system.'],
  ['Un sistema de repetidor','A repeater system','Correcto: amplía el alcance de los radios.','Correct: it extends radio range.'],
  ['Un intercomunicador de timbre','A doorbell intercom','No es un sistema de radio del departamento.','It is not a department radio system.'],
  ['Una línea 911 solo de voz','A voice-only 911 line','El 911 recibe llamadas de emergencia; no es radio interna.','911 receives emergency calls; it is not internal radio.']])],
u3:[
 Q('Tipos de construcción','¿Qué peligro es típico de las edificaciones tipo III?','Which hazard is typical of type III buildings?',2,[
  ['Techos imposibles de penetrar','Roofs impossible to cut','Eso es propio del tipo I.','That is typical of type I.'],
  ['Ventanas que no se pueden abrir','Windows that cannot be opened','Eso es propio del tipo I.','That is typical of type I.'],
  ['Huecos ocultos que propagan el fuego','Concealed voids that spread fire','Correcto: se dan entre techo, cercha y postes.','Correct: they occur between roof, truss and studs.'],
  ['Acero sin protección en todo el techo','Unprotected steel across the roof','Eso es típico del tipo II.','That is typical of type II.']]),
 Q('Tipos de construcción','¿Qué materiales cumplen los criterios del tipo I?','Which materials meet type I criteria?',0,[
  ['Concreto armado y acero protegido','Reinforced concrete and protected steel','Correcto: son materiales no combustibles de alta resistencia.','Correct: they are noncombustible high-rated materials.'],
  ['Acero sin protección y viguetas expuestas','Unprotected steel and exposed joists','Eso es típico del tipo II.','That is typical of type II.'],
  ['Madera laminada de gran tamaño','Large laminated timber','Eso es el tipo IV.','That is type IV.'],
  ['Postes de madera de 2x4','2x4 wood studs','Eso es el tipo V.','That is type V.']]),
 Q('Tipos de construcción','¿De qué material son las paredes exteriores del tipo IV?','What are the exterior walls of type IV made of?',3,[
  ['Madera ligera','Light wood','Las exteriores del tipo IV son no combustibles.','Type IV exterior walls are noncombustible.'],
  ['Postes de madera de 2x4 y 2x6','2x4 and 2x6 wood studs','Eso es una pared del tipo V.','That is a type V wall.'],
  ['Solo paneles de yeso','Drywall only','No son paredes exteriores estructurales.','They are not structural exterior walls.'],
  ['Materiales no combustibles','Noncombustible materials','Correcto: los elementos interiores son de madera pesada.','Correct: the interior members are heavy timber.']]),
 Q('Elementos y riesgos','¿Para qué sirve una pared cortafuego?','What is a fire wall for?',1,[
  ['Para soportar la nieve del techo','To support roof snow loads','No es su función.','That is not its function.'],
  ['Para frenar la propagación del fuego','To stop the spread of fire','Correcto: puede dividir la estructura.','Correct: it can divide the structure.'],
  ['Para ventilar el sótano','To ventilate the basement','No es su función.','That is not its function.'],
  ['Para facilitar la entrada forzada','To make forcible entry easier','Es una de las paredes más difíciles de atravesar.','It is one of the hardest walls to breach.']]),
 Q('Elementos y riesgos','Además de la carga, ¿qué otro riesgo presenta un techo verde?','Besides weight, what other risk does a green roof present?',2,[
  ['Aumenta la resistencia al fuego del techo','It raises the roof’s fire resistance','Puede acelerar la falla estructural si el techo es combustible.','It can speed structural failure if the roof is combustible.'],
  ['Elimina los efectos del viento','It removes wind effects','Los vientos de alta velocidad siguen siendo una preocupación.','High winds remain a concern.'],
  ['La vegetación seca es un riesgo de exposición','Dry vegetation is an exposure risk','Correcto: también puede interferir con la ventilación.','Correct: it can also interfere with ventilation.'],
  ['Facilita ubicar el incendio','It makes locating the fire easier','Puede interferir con los indicadores de ubicación del incendio.','It can interfere with fire-location indicators.']])],
u4:[
 Q('Fuego básico','¿Qué es la temperatura?','What is temperature?',1,[
  ['La energía transferida entre dos sistemas','The energy transferred between two systems','Eso es el calor.','That is heat.'],
  ['La energía cinética promedio de las moléculas','The average kinetic energy of molecules','Correcto: no es lo mismo que calor.','Correct: it is not the same as heat.'],
  ['La cantidad de combustible que arde','The amount of fuel burning','No es una medida de combustible.','It is not a measure of fuel.'],
  ['La velocidad a la que se propaga el fuego','The speed at which fire spreads','Eso es la tasa de propagación.','That is the spread rate.']]),
 MA('Fuego básico','Une cada método de transferencia de calor con su descripción.','Match each heat transfer method with its description.',[[['Conducción','Conduction'],['A través de materiales sólidos','Through solid materials']],[['Convección','Convection'],['Movimiento de calor en fluidos','Heat movement in fluids']],[['Radiación','Radiation'],['Ondas electromagnéticas','Electromagnetic waves']]],'Cada método transfiere calor de forma distinta.','Each method transfers heat differently.'),
 Q('Fuego básico','El calor de un incendio pasa por una viga de acero a otra habitación. ¿Qué método es?','Heat from a fire passes through a steel beam to another room. Which method is it?',0,[
  ['Conducción','Conduction','Correcto: es transferencia a través de un sólido.','Correct: it is transfer through a solid.'],
  ['Convección','Convection','Es movimiento de calor en aire o líquidos.','It is heat movement in air or liquids.'],
  ['Radiación','Radiation','Es energía en ondas electromagnéticas.','It is energy in electromagnetic waves.'],
  ['Pirólisis','Pyrolysis','Es la descomposición del sólido, no un método de transferencia.','It is solid decomposition, not a transfer method.']]),
 Q('Fuego básico','¿Qué ocurre cuando los gases se calientan en un incendio?','What happens when gases heat up in a fire?',2,[
  ['Se contraen y bajan la presión','They contract and lower pressure','Al calentarse se expanden.','They expand when heated.'],
  ['Se enfrían al llegar al techo','They cool when they reach the ceiling','No explica el efecto del calentamiento.','It does not explain the effect of heating.'],
  ['Se expanden y aumentan la presión','They expand and raise pressure','Correcto: pueden empujar humo y calor por las aberturas.','Correct: they can push smoke and heat through openings.'],
  ['Se vuelven más densos y se hunden','They become denser and sink','Al expandirse se vuelven menos densos.','They become less dense as they expand.']]),
 Q('Fuego básico','¿Qué afirmación sobre los combustibles es correcta?','Which statement about fuels is correct?',3,[
  ['Los líquidos arden sin vaporizarse','Liquids burn without vaporizing','Los líquidos necesitan vaporización para arder.','Liquids need vaporization to burn.'],
  ['Los sólidos arden directamente sin necesitar pirólisis previa','Solids burn directly with no prior pyrolysis needed','Los sólidos deben liberar gases por pirólisis.','Solids must release gases through pyrolysis.'],
  ['Los gaseosos requieren pirólisis','Gases require pyrolysis','Eso es para sólidos.','That is for solids.'],
  ['Los gaseosos se mezclan fácilmente con el aire y arden rápido','Gases mix easily with air and burn fast','Correcto: no necesitan cambiar de estado primero.','Correct: they do not need to change state first.']]),
 Q('Fuego básico','El agua que se evapora, ¿qué tipo de cambio es?','Water evaporating, what kind of change is it?',1,[
  ['Una reacción química','A chemical reaction','No forma nuevas sustancias.','It forms no new substances.'],
  ['Un cambio físico','A physical change','Correcto: cambia de estado sin modificar su composición.','Correct: it changes state without changing composition.'],
  ['Una combustión','A combustion','La combustión es una reacción química que libera energía.','Combustion is a chemical reaction that releases energy.'],
  ['Una pirólisis','A pyrolysis','La pirólisis descompone un sólido por calor.','Pyrolysis breaks down a solid with heat.']])],
u5:[
 Q('EPP','¿En qué se diferencia el EPP forestal del estructural?','How does wildland PPE differ from structural PPE?',2,[
  ['Es más pesado y protege más del calor radiante y las llamas','It is heavier and protects more from radiant heat and flames','Eso describe al EPP estructural.','That describes structural PPE.'],
  ['Es igual, pero de otro color','It is the same, in another color','Están diseñados para condiciones distintas.','They are designed for different conditions.'],
  ['Es más ligero y transpirable, con menos resistencia al calor','It is lighter and breathable, with less heat resistance','Correcto: se diseña para movilidad y largas caminatas.','Correct: it is designed for mobility and long hikes.'],
  ['Incluye SCBA integrado','It includes an integrated SCBA','El SCBA es un equipo aparte.','The SCBA is a separate piece of equipment.']]),
 Q('SCBA','¿Cuál es un componente del SCBA de circuito abierto?','Which is a component of an open-circuit SCBA?',0,[
  ['Regulador de presión','Pressure regulator','Correcto: junto con cilindro, mangueras, máscara, manómetro y PASS.','Correct: with cylinder, hoses, facepiece, gauge and PASS.'],
  ['Cartucho químico purificador','Chemical purifying cartridge','Eso es de respiradores purificadores, no del SCBA.','That belongs to air-purifying respirators, not SCBA.'],
  ['Filtro de partículas','Particulate filter','El SCBA entrega aire del cilindro, no filtra el ambiente.','SCBA supplies cylinder air; it does not filter the environment.'],
  ['Compresor portátil integrado','Built-in portable compressor','El aire viene del cilindro.','The air comes from the cylinder.']]),
 Q('SCBA','¿Cuándo se inspecciona el SCBA?','When is the SCBA inspected?',3,[
  ['Solo una vez al año, en la revisión anual','Only once a year, at the annual check','Es insuficiente.','It is not enough.'],
  ['Solo cuando el equipo falla durante un incendio','Only when it fails during a fire','Debe inspeccionarse antes de que falle.','It must be inspected before it fails.'],
  ['Solo si un compañero lo pide al entrar','Only if a teammate asks at entry','No depende de una petición.','It does not depend on a request.'],
  ['Después de cada uso y al inicio de turno','After each use and at shift start','Correcto: además según el fabricante y la política del departamento.','Correct: also per the manufacturer and department policy.']]),
 Q('SCBA','¿Cuál es una técnica de salida de no emergencia?','Which is a non-emergency exit technique?',1,[
  ['Saltar por una ventana de piso alto','Jump out a high-floor window','Es una acción extrema, no una salida planeada.','It is an extreme action, not a planned exit.'],
  ['Retirarse por la misma ruta de entrada','Withdraw along the same route used to enter','Correcto: es una de las tres técnicas.','Correct: it is one of the three techniques.'],
  ['Esperar a que apaguen el fuego','Wait until the fire is out','No es una técnica de salida.','It is not an exit technique.'],
  ['Salir por la ruta más corta sin avisar','Leave by the shortest route without telling anyone','Rompe la rendición de cuentas y la comunicación.','It breaks accountability and communication.']]),
 Q('SCBA','¿Cómo se rellenan comúnmente los cilindros de SCBA?','How are SCBA cylinders commonly refilled?',2,[
  ['Con bombas de agua portátiles','With portable water pumps','Las bombas de agua no llenan cilindros de aire.','Water pumps do not fill air cylinders.'],
  ['Con cilindros desechables de un solo uso','With single-use disposable cylinders','Los cilindros se rellenan y reutilizan.','Cylinders are refilled and reused.'],
  ['Con compresores de alta presión y cascada','With high-pressure compressors and cascade','Correcto: también hay unidades móviles de recarga.','Correct: there are also mobile refill units.'],
  ['Con compresores de taller de baja presión','With low-pressure shop compressors','No alcanzan la presión requerida.','They do not reach the required pressure.']]),
 Q('EPP','¿Qué puede pasar si el EPP no se inspecciona, limpia y mantiene?','What can happen if PPE is not inspected, cleaned and maintained?',0,[
  ['Acumula contaminantes y pierde efectividad','It accumulates contaminants and loses effectiveness','Correcto: por ejemplo carcinógenos.','Correct: carcinogens, for example.'],
  ['Solo se ve más sucio, sin riesgo','It only looks dirtier, with no risk','Puede poner en riesgo al bombero.','It can put the firefighter at risk.'],
  ['Se vuelve más resistente al calor','It becomes more heat resistant','Pierde efectividad térmica.','It loses thermal effectiveness.'],
  ['Solo afecta la vida útil del casco y los guantes','It only affects the life of the helmet and gloves','Afecta todo el EPP.','It affects all PPE.']])],
u6:[
 Q('Clases de fuego','¿Qué agentes se usan en fuegos de clase B?','Which agents are used on class B fires?',1,[
  ['Solo agentes a base de agua a presión','Only pressurized water-based agents','El agua no es el agente típico para líquidos inflamables.','Water is not the typical agent for flammable liquids.'],
  ['CO₂, polvo seco y espuma de clase B','CO₂, dry chemical and class B foam','Correcto: son los agentes de clase B.','Correct: these are the class B agents.'],
  ['Polvo seco de clase D para metales','Class D dry powder for metals','Eso es para metales combustibles.','That is for combustible metals.'],
  ['Solo espuma de clase A para ordinarios','Only class A foam for ordinary fuels','La espuma de clase A es para combustibles ordinarios.','Class A foam is for ordinary combustibles.']]),
 Q('Clases de fuego','Un extintor de agua almacenada a presión sirve para...','A stored-pressure water extinguisher is suitable for...',3,[
  ['Clases A y B','Classes A and B','Solo es apto para clase A.','It is rated for class A only.'],
  ['Clases B y C','Classes B and C','El agua no se usa en clase B ni C.','Water is not used on class B or C.'],
  ['Clases A, B y C','Classes A, B and C','Solo es apto para clase A.','It is rated for class A only.'],
  ['Solo clase A','Class A only','Correcto: combustibles ordinarios.','Correct: ordinary combustibles.']]),
 Q('Uso del extintor','¿En qué clases de fuego son más efectivos los extintores de CO₂?','On which fire classes are CO₂ extinguishers most effective?',0,[
  ['B y C','B and C','Correcto: no conducen electricidad y sirven con líquidos inflamables.','Correct: they do not conduct electricity and suit flammable liquids.'],
  ['A y K','A and K','No son lo más efectivo en esas clases.','They are not most effective on those classes.'],
  ['Solo D','Only D','No sirven para metales combustibles.','They are not for combustible metals.'],
  ['Solo A','Only A','No son lo más efectivo en combustibles ordinarios.','They are not most effective on ordinary combustibles.']]),
 Q('Uso del extintor','Usas CO₂ al aire libre con viento fuerte. ¿Qué esperas?','You use CO₂ outdoors in strong wind. What do you expect?',2,[
  ['Que el viento aumente su alcance','That wind increases its reach','El viento lo dispersa.','Wind scatters it.'],
  ['Que congele la manguera del camión','That it freezes the truck’s hose','No tiene relación con las mangueras del camión.','It has nothing to do with the truck’s hoses.'],
  ['Que el viento disperse el agente','That wind scatters the agent','Correcto: su alcance ya es limitado.','Correct: its reach is already limited.'],
  ['Que no se descargue en la intemperie','That it will not discharge outdoors','Sí descarga; el problema es la dispersión.','It does discharge; the issue is dispersal.']]),
 Q('Clases de fuego','¿Por qué no se usa agua en un fuego de metales combustibles?','Why is water not used on a combustible metal fire?',1,[
  ['Porque el agua conduce electricidad','Because water conducts electricity','Eso es un problema de clase C.','That is a class C problem.'],
  ['Porque el fuego reacciona violentamente','Because the fire reacts violently','Correcto: por eso se usan solo agentes de clase D.','Correct: that is why only class D agents are used.'],
  ['Porque enfría muy poco','Because it cools very little','El problema es la reacción violenta.','The problem is the violent reaction.'],
  ['Porque no alcanza la base del fuego','Because it cannot reach the base of the fire','El problema es la reacción violenta.','The problem is the violent reaction.']])],
u7:[
 Q('Cuerdas','¿Qué ventaja tienen las cuerdas sintéticas sobre las naturales?','What advantage do synthetic ropes have over natural ones?',3,[
  ['Absorben más agua','They absorb more water','Absorben menos agua.','They absorb less water.'],
  ['Pierden resistencia al mojarse','They lose strength when wet','Eso es propio de la fibra natural.','That is typical of natural fiber.'],
  ['Se deterioran más rápido con el moho','They deteriorate faster with mildew','Resisten mejor el moho.','They resist mildew better.'],
  ['Resisten mejor el moho y los químicos','They resist mildew and chemicals better','Correcto: además son más ligeras y duran más.','Correct: they are also lighter and last longer.']]),
 Q('Cuerdas','¿Cómo se lava y seca una cuerda sintética?','How is a synthetic rope washed and dried?',0,[
  ['Agua tibia y jabón suave; secar a la sombra','Warm water and mild soap; dry in the shade','Correcto: el calor excesivo y el sol la dañan.','Correct: excess heat and sun damage it.'],
  ['Con cloro y una secadora a alta temperatura','With bleach and a high-heat dryer','El cloro y el calor la dañan.','Bleach and heat damage it.'],
  ['Con agua hirviendo y secado directo al sol','With boiling water and direct sun drying','El calor excesivo la daña.','Excess heat damages it.'],
  ['Nunca se lava','It is never washed','Las sintéticas se lavan; las naturales rara vez.','Synthetics are washed; natural ropes rarely are.']]),
 Q('Cuerdas','¿Qué se anota en el registro de una cuerda?','What is recorded on a rope’s log?',2,[
  ['Solo la fecha y el lugar de compra','Only the date and place of purchase','El registro incluye mucho más.','The log includes much more.'],
  ['Solo el nombre de quien la usó la última vez','Only the name of who used it last','El registro incluye mucho más.','The log includes much more.'],
  ['Compra, uso, inspecciones, limpieza y retiro','Purchase, use, inspections, cleaning and retirement','Correcto: permite saber su historia de uso.','Correct: it lets you know its use history.'],
  ['Solo los días que estuvo guardada sin usar','Only the days it was stored unused','El registro incluye mucho más.','The log includes much more.']]),
 Q('Cuerdas','¿Cuál es la forma correcta de almacenar una cuerda?','What is the correct way to store a rope?',1,[
  ['Colgada al sol para que no se enmohezca','Hung in the sun so it does not mildew','La luz solar daña la cuerda.','Sunlight damages rope.'],
  ['Limpia, seca, en un lugar fresco y oscuro','Clean, dry, in a cool, dark place','Correcto: lejos de químicos y objetos afilados.','Correct: away from chemicals and sharp objects.'],
  ['Húmeda en una bolsa cerrada','Damp in a closed bag','La humedad favorece el moho y el deterioro.','Moisture favors mildew and deterioration.'],
  ['Junto a baterías y solventes','Next to batteries and solvents','Los químicos dañan la cuerda.','Chemicals damage rope.']]),
 Q('Nudos','¿Para qué sirve el nudo figura ocho?','What is the figure eight knot for?',0,[
  ['Crear un lazo de anclaje','Making an anchor loop','Correcto: la variante con gaza permite lazos más grandes.','Correct: the bight variant allows larger loops.'],
  ['Unir cinta plana','Joining flat webbing','Eso es el nudo de agua.','That is the water knot.'],
  ['Fijar rápido a un poste','Quickly tying to a post','Eso es el ballestrinque.','That is the clove hitch.'],
  ['Rematar el extremo de la cuerda','Finishing the rope end','Eso es el nudo simple de seguridad.','That is the overhand safety knot.']])],
u8:[
 Q('Uso de escaleras','¿Cómo se desciende a una víctima inconsciente por una escalera?','How is an unconscious victim brought down a ladder?',1,[
  ['Pidiéndole que baje por sí sola','Asking her to climb down alone','Una persona inconsciente no puede colaborar.','An unconscious person cannot help.'],
  ['Con correas, descendida por dos bomberos','With straps, lowered by two firefighters','Correcto: uno la sostiene y otro la guía.','Correct: one holds and one guides.'],
  ['Al hombro de un solo bombero sin correas','On one firefighter’s shoulder without straps','Sin correas no queda asegurada.','Without straps she is not secured.'],
  ['Esperando a que recupere la consciencia','Waiting for her to regain consciousness','Se retrasa el rescate.','It delays the rescue.']]),
 Q('Uso de escaleras','Una escalera ya está apoyada y debes moverla. ¿Qué haces?','A ladder is already in place and you must move it. What do you do?',3,[
  ['La deslizo por la pared con un bombero arriba','Slide it along the wall with a firefighter on it','Es inseguro con una persona encima.','It is unsafe with a person on it.'],
  ['La empujo sobre el pie sin bajarla','Push it over its foot without lowering it','Puede caerse o perder estabilidad.','It can fall or lose stability.'],
  ['La muevo solo si el viento lo permite','Move it only if wind allows','El viento no cambia el procedimiento.','Wind does not change the procedure.'],
  ['La bajo, la reposiciono y la levanto de nuevo','Lower it, reposition it and raise it again','Correcto: una escalera apoyada no se mueve así.','Correct: a ladder in place is not moved otherwise.']]),
 Q('Uso de escaleras','¿Qué factores afectan el posicionamiento de una escalera portátil?','Which factors affect ground ladder positioning?',2,[
  ['Solo el tipo y la marca de la escalera','Only the ladder type and brand','Hay más factores.','There are more factors.'],
  ['El color y el número de peldaños de la escalera','Color and number of rungs of the ladder','No influyen en el posicionamiento.','They do not influence positioning.'],
  ['Superficie, ángulo, viento, obstáculos y acceso','Surface, angle, wind, obstacles and access','Correcto: también el acceso para rescate.','Correct: also access for rescue.'],
  ['Únicamente la altura y el ancho del edificio','Only the building height and width','Hay más factores.','There are more factors.']]),
 Q('Uso de escaleras','¿Qué norma NFPA regula el uso y las pruebas de escaleras portátiles?','Which NFPA standard covers use and testing of ground ladders?',0,[
  ['NFPA 1932','NFPA 1932','Correcto: mantenimiento adecuado y seguro.','Correct: proper and safe maintenance.'],
  ['NFPA 1931','NFPA 1931','Regula el diseño de escaleras portátiles.','It covers ground ladder design.'],
  ['NFPA 1901','NFPA 1901','Regula los vehículos de bomberos.','It covers fire apparatus.'],
  ['NFPA 1962','NFPA 1962','Regula el uso, prueba e inspección de mangueras.','It covers hose use, testing and inspection.']]),
 Q('Uso de escaleras','¿Cómo se despliega una escalera de techo sobre un techo inclinado?','How is a roof ladder deployed on a pitched roof?',1,[
  ['Se lanza desde abajo para que se afirme sola','Thrown from below so it sets itself','No se asegura de esa forma.','It is not secured that way.'],
  ['Ganchos sobre la cumbrera, empujando hacia abajo','Hooks over the ridge, pushing down','Correcto: se sube con ella extendida.','Correct: you climb with it extended.'],
  ['Con la escalera plegada sobre el borde','Folded over the edge','No queda anclada.','It is not anchored.'],
  ['Apoyada solo en el canalón','Resting only on the gutter','No ofrece un anclaje seguro.','It offers no secure anchor.']]),
 Q('Uso de escaleras','¿Qué medida reduce el riesgo eléctrico al levantar escaleras?','Which measure reduces electrical risk when raising ladders?',3,[
  ['Usar escaleras metálicas para disipar corriente','Use metal ladders to dissipate current','El metal conduce electricidad.','Metal conducts electricity.'],
  ['Levantarla rápido cerca de los cables','Raise it fast near the wires','Se mantiene la distancia, no se acelera.','You keep distance, you do not hurry.'],
  ['Apoyarla en el cable para probar su estabilidad','Rest it on the wire to test stability','Nunca se apoya en líneas eléctricas.','It is never rested on power lines.'],
  ['Verificar que no haya líneas y usar fibra de vidrio','Check for lines and use fiberglass','Correcto: son aislantes y se mantiene 3 m de distancia.','Correct: they insulate and you keep 3 m away.']])]
};
Object.keys(POOLS).forEach(id=>{UNITS.find(u=>u.id===id).pool=POOLS[id]});
Object.assign(SKEN,{'Clases de fuego':'Fire classes','Uso del extintor':'Using extinguishers','Cuerdas':'Ropes','Nudos':'Knots','Escaleras':'Ladders','Uso de escaleras':'Ladder use'});
