// Pilot content: Unit 4 (Fire dynamics) and Unit 5 (PPE and SCBA). Each text is [Spanish, English].
const L=(a,b)=>[a,b];
// mc option = [text, why-text]; c = index of the correct option (the app shuffles the options)
const UNITS=[
{id:'u1',name:L('Servicio de bomberos y seguridad','Fire service and safety'),lessons:[
 {id:'a',name:L('Organización y misión','Organization and mission'),
  cards:[
   L('La misión del servicio de bomberos es salvar vidas, proteger bienes y preservar el medio ambiente. La autoridad competente (AHJ) decide qué servicios necesita la comunidad.','The fire service mission is to save lives, protect property and preserve the environment. The authority having jurisdiction (AHJ) decides which services the community needs.'),
   L('La estructura más común es piramidal. La cadena de mando es una línea ininterrumpida de pasos y ayuda a asegurar la unidad de mando. El alcance de control es de tres a siete personas; cinco es lo óptimo.','The most common structure is a pyramid. The chain of command is an unbroken line of steps and helps ensure unity of command. Span of control is three to seven people; five is optimal.'),
   L('La división del trabajo reparte trabajos grandes en tareas pequeñas: asigna responsabilidad, define tareas claras y evita duplicar esfuerzos.','Division of labor splits big jobs into small tasks: it assigns responsibility, defines clear tasks and avoids duplicated effort.')],
  ex:[
   {s:'Organización',t:'mc',q:L('¿Cuál es el alcance de control óptimo para un supervisor?','What is the optimal span of control for a supervisor?'),c:2,o:[
    [L('Tres personas','Three people'),L('Tres es el mínimo del rango, no el óptimo.','Three is the low end of the range, not the optimum.')],
    [L('Siete personas','Seven people'),L('Siete es el máximo del rango, no el óptimo.','Seven is the top of the range, not the optimum.')],
    [L('Cinco personas','Five people'),L('Correcto: el rango es de tres a siete y cinco es lo óptimo.','Correct: the range is three to seven and five is optimal.')],
    [L('Diez personas','Ten people'),L('Está fuera del rango de tres a siete.','It is outside the three to seven range.')]]},
   {s:'Organización',t:'mc',q:L('¿Qué ayuda a asegurar adherirse a la cadena de mando?','What does following the chain of command help ensure?'),c:0,o:[
    [L('La unidad de mando','Unity of command'),L('Correcto: cada persona sabe a quién responde.','Correct: each person knows who they report to.')],
    [L('Un alcance de control mayor','A larger span of control'),L('El alcance de control es otro principio y no depende de la cadena.','Span of control is a separate principle and does not come from the chain.')],
    [L('La división del trabajo','Division of labor'),L('Es otro principio: reparte tareas, no define a quién se reporta.','It is a separate principle: it splits tasks, not who reports to whom.')],
    [L('La rotación de puestos','Job rotation'),L('No es un principio de la estructura organizacional del texto.','It is not an organizational principle in the text.')]]},
   {s:'Organización',t:'ma',q:L('Une cada principio con su descripción.','Match each principle with its description.'),pairs:[
    [L('Unidad de mando','Unity of command'),L('Cada persona responde a un solo supervisor','Each person reports to one supervisor')],[L('Cadena de mando','Chain of command'),L('Línea ininterrumpida de pasos de arriba a abajo','Unbroken line of steps from top to bottom')],[L('Alcance de control','Span of control'),L('Número de personas que un supervisor dirige bien','Number of people a supervisor directs well')],[L('División del trabajo','Division of labor'),L('Repartir un trabajo grande en tareas pequeñas','Splitting a big job into small tasks')]],e:L('Cada término describe una parte distinta de cómo se organiza el departamento.','Each term describes a different part of how the department is organized.')},
   {s:'Organización',t:'mc',q:L('Notas un cambio importante en la situación de la escena. ¿Cómo lo informas?','You notice an important change at the scene. How do you report it?'),c:1,o:[
    [L('Directo al jefe del departamento para ir más rápido','Straight to the department chief to be faster'),L('Se salta la cadena de mando y confunde quién dirige.','It skips the chain of command and confuses who is in charge.')],
    [L('A tu supervisor directo, por la cadena de mando','To your direct supervisor, through the chain of command'),L('Correcto: así la información sube ordenada.','Correct: this way information moves up in order.')],
    [L('A cualquier unidad que escuche el radio','To any unit that hears the radio'),L('Dispersa la información y nadie asume el mando.','It scatters the information and no one takes command.')],
    [L('Esperas al final de la operación','You wait until the end of the operation'),L('El cambio puede poner en riesgo al equipo si no se informa a tiempo.','The change can endanger the crew if it is not reported in time.')]]}]},
 {id:'b',name:L('Seguridad del bombero','Firefighter safety'),
  cards:[
   L('NFPA 1500 pide: exámenes médicos previos y periódicos, uso de EPP, entrenamiento, control de la fatiga, sistemas de rendición de cuentas y rehabilitación en la escena.','NFPA 1500 requires: pre-employment and periodic medical exams, PPE use, training, fatigue control, accountability systems and rehabilitation at the scene.'),
   L('Problemas frecuentes: enfermedades cardíacas, cáncer por exposición al humo, lesiones musculoesqueléticas (sobre todo espalda), estrés térmico y estrés postraumático.','Common problems: heart disease, smoke-related cancer, musculoskeletal injuries (especially back), heat stress and post-traumatic stress.'),
   L('En el camión: cinturón siempre y no te pongas el EPP con el vehículo en movimiento. La rendición de cuentas (etiquetas, tableros, tarjetas, RFID) indica quién está en la escena y en qué zona.','In the apparatus: seat belt always and do not put on PPE while the vehicle is moving. Accountability (tags, boards, cards, RFID) shows who is on scene and in which zone.')],
  ex:[
   {s:'Seguridad',t:'mc',q:L('¿Qué norma NFPA regula el programa de salud y seguridad ocupacional del bombero?','Which NFPA standard covers the firefighter occupational safety and health program?'),c:3,o:[
    [L('NFPA 1001','NFPA 1001'),L('Regula los requisitos mínimos de calificación del bombero.','It covers minimum firefighter qualifications.')],
    [L('NFPA 1710','NFPA 1710'),L('Regula la organización y el despacho de bomberos de carrera.','It covers organization and dispatch of career departments.')],
    [L('NFPA 1851','NFPA 1851'),L('Regula el cuidado y mantenimiento del EPP.','It covers PPE care and maintenance.')],
    [L('NFPA 1500','NFPA 1500'),L('Correcto: protege la salud y seguridad del bombero.','Correct: it protects firefighter health and safety.')]]},
   {s:'Seguridad',t:'mc',q:L('Vas en el camión hacia una emergencia. ¿Qué haces con tu EPP y tu cinturón?','You ride the apparatus to an emergency. What do you do about your PPE and seat belt?'),c:1,o:[
    [L('Te pones el EPP en camino para ahorrar tiempo','You put on PPE en route to save time'),L('No se debe vestir el EPP con el vehículo en movimiento.','PPE must not be donned while the vehicle is moving.')],
    [L('Cinturón puesto y EPP con el camión detenido','Belt on, PPE donned when the truck is stopped'),L('Correcto: el cinturón es obligatorio con el vehículo en marcha.','Correct: the belt is mandatory while the vehicle moves.')],
    [L('Te quitas el cinturón al acercarte para bajar más rápido','You unbuckle near the scene to get out faster'),L('Aumenta el riesgo de lesión si hay frenado o choque.','It raises injury risk if the truck brakes hard or crashes.')],
    [L('Te sueltas el cinturón para alcanzar el equipo','You unbuckle to reach equipment'),L('Todo el equipo se toma con el camión detenido.','All equipment is taken once the truck is stopped.')]]},
   {s:'Seguridad',t:'mc',q:L('¿Cuál de estas medidas exige NFPA 1500?','Which of these measures does NFPA 1500 require?'),c:0,o:[
    [L('Exámenes médicos previos y periódicos','Pre-employment and periodic medical exams'),L('Correcto: forman parte de los requisitos de salud.','Correct: they are part of the health requirements.')],
    [L('EPP solo en incendios estructurales','PPE only at structure fires'),L('El EPP se exige según el riesgo, no solo en un tipo de incendio.','PPE is required by hazard, not at one type of fire only.')],
    [L('Reportes de salud solo después de una lesión','Health reports only after an injury'),L('Los exámenes son previos y periódicos, no solo tras lesiones.','Exams are pre-employment and periodic, not only after injuries.')],
    [L('Rehabilitación solo en la estación','Rehabilitation only at the station'),L('La norma pide rehabilitación en la escena.','The standard calls for rehabilitation at the scene.')]]},
   {s:'Seguridad',t:'mc',q:L('¿Para qué sirve un sistema de rendición de cuentas del personal?','What is a personnel accountability system for?'),c:2,o:[
    [L('Para medir el consumo de aire de cada bombero en turno','To measure each firefighter’s air use during a shift'),L('Eso lo controla el manómetro del SCBA, no el sistema de rendición.','That is tracked by the SCBA gauge, not the accountability system.')],
    [L('Para registrar las horas extra del personal','To record overtime hours'),L('Es un control administrativo, no de seguridad en la escena.','That is administrative, not scene safety.')],
    [L('Para saber quién está en la escena y en qué zona','To know who is on scene and in which zone'),L('Correcto: permite localizar al personal si hay una emergencia.','Correct: it lets you locate personnel if an emergency occurs.')],
    [L('Para asignar los camiones a cada estación','To assign apparatus to stations'),L('Eso corresponde a la organización del despacho.','That belongs to dispatch organization.')]]}]}],
check:[
 {s:'Organización',t:'mc',q:L('¿Cuál es la misión general del servicio de bomberos?','What is the general mission of the fire service?'),c:1,o:[
  [L('Hacer cumplir las normas de construcción y de seguridad en las obras','Enforce building codes and construction site safety rules'),L('La inspección es un apoyo, no la misión general.','Inspection is a support activity, not the general mission.')],
  [L('Salvar vidas, proteger bienes y preservar el medio ambiente','Save lives, protect property and preserve the environment'),L('Correcto: es la misión general.','Correct: this is the general mission.')],
  [L('Atender solo incendios estructurales','Respond only to structure fires'),L('Incluye rescate, educación pública y prevención.','It includes rescue, public education and prevention.')],
  [L('Dar servicio solo en horario de oficina','Serve only during office hours'),L('El servicio de emergencia es continuo.','Emergency service is continuous.')]]},
 {s:'Seguridad',t:'mc',q:L('¿Qué norma NFPA fija los requisitos mínimos de calificación del bombero profesional?','Which NFPA standard sets minimum qualifications for professional firefighters?'),c:3,o:[
  [L('NFPA 1500','NFPA 1500'),L('Es el programa de salud y seguridad ocupacional.','It is the occupational safety and health program.')],
  [L('NFPA 1710','NFPA 1710'),L('Trata de organización y despacho de bomberos de carrera.','It covers organization and dispatch of career departments.')],
  [L('NFPA 1620','NFPA 1620'),L('Trata de la planeación pre-incidente.','It covers pre-incident planning.')],
  [L('NFPA 1001','NFPA 1001'),L('Correcto: asegura las competencias básicas.','Correct: it ensures basic competencies.')]]},
 {s:'Seguridad',t:'mc',q:L('Trabajas en un incidente en una autopista. ¿Qué haces?','You work an incident on a highway. What do you do?'),c:2,o:[
  [L('Trabajas de espaldas al tráfico, confiando en que te vean sin señalización','You work with your back to traffic, trusting drivers to see you with no signs'),L('Te deja expuesto a los vehículos que pasan.','It leaves you exposed to passing vehicles.')],
  [L('Dejas un carril abierto junto a la unidad','You leave a lane open next to the unit'),L('Pone al personal junto al tráfico en movimiento.','It puts personnel beside moving traffic.')],
  [L('Estableces zona protegida, vehículos como escudo y ropa reflectante','You set a protected zone, use vehicles as a shield, wear reflective gear'),L('Correcto: además se usa buena iluminación y se coordina con las fuerzas de seguridad.','Correct: you also use good lighting and coordinate with law enforcement.')],
  [L('Estacionas lejos de la escena para no estorbar','You park far from the scene to stay out of the way'),L('Se pierde la protección que da la unidad como escudo.','You lose the protection the unit gives as a shield.')]]}]},
{id:'u2',name:L('Comunicaciones','Communications'),lessons:[
 {id:'a',name:L('Llamadas de emergencia','Emergency calls'),
  cards:[
   L('Se reciben las llamadas con calma y con preguntas guía para obtener lo crítico: tipo de emergencia, ubicación exacta, número de personas y riesgos. Luego se despachan los recursos de forma clara, rápida y ordenada.','Calls are taken calmly with guide questions to get what is critical: type of emergency, exact location, number of people and hazards. Then resources are dispatched clearly, quickly and in order.'),
   L('Sistemas: CAD (despacho asistido por computadora), consolas, grabadoras de audio, líneas de emergencia (911), radios de despacho y localización AVL.','Systems: CAD (computer-aided dispatch), consoles, audio recorders, emergency lines (911), dispatch radios and AVL tracking.'),
   L('Las llamadas que no son de emergencia se atienden con cortesía, se registran, siguen el protocolo del departamento y se transfieren si hace falta, sin interferir con las emergencias.','Non-emergency calls are handled politely, logged, follow department protocol and are transferred if needed, without interfering with emergencies.')],
  ex:[
   {s:'Llamadas',t:'mc',q:L('Quien llama a emergencias está muy alterado. ¿Qué haces?','A caller to emergency services is very upset. What do you do?'),c:3,o:[
    [L('Cuelgas y devuelves la llamada más tarde','Hang up and call back later'),L('Se pierde tiempo crítico y la persona puede no contestar.','Critical time is lost and the person may not answer.')],
    [L('Despachas de inmediato sin confirmar la ubicación','Dispatch at once without confirming the location'),L('Sin ubicación exacta las unidades no llegan al lugar correcto.','Without the exact location units cannot reach the right place.')],
    [L('Pides un relato completo sin interrumpir','Ask for a full account without interrupting'),L('Se pierde tiempo; las preguntas guía obtienen lo crítico más rápido.','It wastes time; guide questions get the critical facts faster.')],
    [L('Mantienes la calma y usas preguntas guía','Stay calm and use guide questions'),L('Correcto: tipo de emergencia, ubicación, personas y riesgos.','Correct: type of emergency, location, people and hazards.')]]},
   {s:'Llamadas',t:'ma',q:L('Une cada sistema con su función.','Match each system with its function.'),pairs:[
    [L('CAD','CAD'),L('Despacho asistido por computadora','Computer-aided dispatch')],[L('AVL','AVL'),L('Localización de las unidades','Location tracking of units')],[L('Grabadora de audio','Audio recorder'),L('Registra las llamadas y transmisiones','Records calls and transmissions')],[L('911','911'),L('Línea telefónica de emergencia','Emergency phone line')]],e:L('Cada sistema cubre una parte distinta de recibir y procesar emergencias.','Each system covers a different part of receiving and processing emergencies.')},
   {s:'Llamadas',t:'mc',q:L('Entra una llamada que no es de emergencia mientras atiendes otras. ¿Cómo la manejas?','A non-emergency call comes in while you handle others. How do you manage it?'),c:0,o:[
    [L('Con cortesía, la registras y la transfieres','Politely, log it and transfer it'),L('Correcto: sin interferir con las llamadas de emergencia.','Correct: without interfering with emergency calls.')],
    [L('La atiendes primero, antes que las emergencias en curso','You handle it first, before the emergencies in progress'),L('Las emergencias siempre tienen prioridad.','Emergencies always take priority.')],
    [L('La ignoras sin registrarla','You ignore it without logging it'),L('Debe registrarse y seguir el protocolo.','It must be logged and follow protocol.')],
    [L('La cortas rápido y con tono seco','You cut it short with a curt tone'),L('El tono debe seguir siendo profesional.','The tone must stay professional.')]]},
   {s:'Llamadas',t:'mc',q:L('Ya tienes tipo de emergencia, ubicación, personas y riesgos. ¿Qué sigue?','You have the type of emergency, location, people and hazards. What comes next?'),c:2,o:[
    [L('Esperar la aprobación del jefe de departamento','Wait for department chief approval'),L('Retrasa la respuesta; el despachador sigue el protocolo.','It delays the response; the dispatcher follows protocol.')],
    [L('Enviar todas las unidades disponibles','Send every available unit'),L('Se despachan los recursos apropiados, no todos.','The appropriate resources are dispatched, not all.')],
    [L('Despachar los recursos apropiados con claridad','Dispatch the appropriate resources clearly'),L('Correcto: también de forma rápida.','Correct: and also quickly.')],
    [L('Pedir a quien llama que espere en línea sin despachar','Ask the caller to hold without dispatching'),L('El despacho no debe esperar a que termine la llamada.','Dispatch should not wait for the call to end.')]]}]},
 {id:'b',name:L('Radios del departamento','Department radios'),
  cards:[
   L('Se usan radios portátiles y móviles en frecuencias UHF o VHF, radio digital, repetidores y sistemas trunked, con canales de comando, operaciones, apoyo y seguridad.','Portable and mobile radios on UHF or VHF, digital radio, repeaters and trunked systems are used, with command, operations, support and safety channels.'),
   L('Limitaciones: estructuras metálicas o subterráneas, zonas muertas, saturación del canal, fallas del repetidor, ruido ambiental y mal uso (batería baja, micrófono mal colocado).','Limits: metal or underground structures, dead zones, channel overload, repeater failure, ambient noise and misuse (low battery, poorly placed microphone).'),
   L('Pautas: hablar con claridad y concisión, usar lenguaje profesional y códigos, no hablar al mismo tiempo que otros, mantener el radio cargado, seguir la cadena de mando e identificarte al iniciar.','Guidelines: speak clearly and briefly, use professional language and codes, do not talk over others, keep the radio charged, follow the chain of command and identify yourself when you start.')],
  ex:[
   {s:'Radios',t:'mc',q:L('En un sótano de concreto pierdes la señal del radio. ¿Cuál es la causa más probable?','In a concrete basement you lose the radio signal. What is the most likely cause?'),c:1,o:[
    [L('El canal de comando está reservado solo para el jefe','The command channel is reserved only for the chief'),L('Los canales se asignan por función; no explica la pérdida de señal.','Channels are assigned by function; that does not explain signal loss.')],
    [L('Interferencia de estructuras subterráneas','Interference from underground structures'),L('Correcto: puede haber zonas muertas sin cobertura.','Correct: there can be dead zones with no coverage.')],
    [L('El radio digital no funciona bajo techo','Digital radio does not work indoors'),L('Funciona en interiores; el problema es la estructura.','It works indoors; the problem is the structure.')],
    [L('Falta de un código de identificación','A missing identification code'),L('Identificarse es una pauta de uso, no afecta la señal.','Identifying yourself is a usage guideline and does not affect signal.')]]},
   {s:'Radios',t:'mc',q:L('¿Qué pauta de uso del radio es correcta?','Which radio usage guideline is correct?'),c:3,o:[
    [L('Hablar al mismo tiempo que otros para ahorrar tiempo','Talk at the same time as others to save time'),L('Las transmisiones simultáneas se interfieren y nadie entiende.','Simultaneous transmissions interfere and nobody is understood.')],
    [L('Usar lenguaje coloquial en lugar de códigos','Use casual language instead of codes'),L('Se usa lenguaje profesional y códigos establecidos.','Professional language and established codes are used.')],
    [L('Saltarte la cadena de mando si hay prisa','Skip the chain of command when in a hurry'),L('Los mensajes siguen la cadena de mando.','Messages follow the chain of command.')],
    [L('Identificarte al iniciar y hablar claro y breve','Identify yourself at the start and speak clearly and briefly'),L('Correcto: es la pauta del departamento.','Correct: this is the department guideline.')]]},
   {s:'Radios',t:'mc',q:L('Dos compañeros transmiten a la vez y se corta el mensaje. ¿Qué pauta se incumplió?','Two teammates transmit at once and the message is cut off. Which guideline was broken?'),c:0,o:[
    [L('Evitar hablar simultáneamente con otros','Avoid talking at the same time as others'),L('Correcto: hay que esperar a que termine la transmisión.','Correct: wait until the transmission ends.')],
    [L('Mantener el radio con la batería cargada','Keep the radio battery charged'),L('La batería no explica la interferencia entre dos voces.','Battery does not explain two voices interfering.')],
    [L('Usar códigos establecidos','Use established codes'),L('Los códigos no evitan que dos personas hablen a la vez.','Codes do not stop two people talking at once.')],
    [L('Seguir la cadena de mando','Follow the chain of command'),L('Ayuda a ordenar mensajes, pero aquí el fallo fue hablar a la vez.','It helps order messages, but here the failure was talking at once.')]]},
   {s:'Radios',t:'mc',q:L('¿Qué ayuda a evitar fallas por mal uso del radio?','What helps prevent failures from radio misuse?'),c:2,o:[
    [L('Usarlo siempre con la batería baja para ahorrar carga y tiempo','Always use it on low battery to save charge and time'),L('Una batería baja es una causa de falla.','A low battery is a cause of failure.')],
    [L('Alejar el micrófono de la boca','Hold the microphone away from the mouth'),L('Un micrófono mal colocado reduce la claridad.','A poorly placed microphone reduces clarity.')],
    [L('Mantener el radio cargado y con el micrófono bien colocado','Keep the radio charged with the microphone well placed'),L('Correcto: son las pautas de cuidado del equipo.','Correct: these are the equipment care guidelines.')],
    [L('Cambiar de canal sin avisar','Change channel without telling anyone'),L('Hace que el mensaje no llegue a quien debe.','The message will not reach the right people.')]]}]}],
check:[
 {s:'Radios',t:'mc',q:L('¿Qué tipo de radios se usan para las comunicaciones internas?','What type of radios is used for internal communications?'),c:2,o:[
  [L('Solo radios fijos instalados en la estación base','Only fixed radios installed at the base station'),L('También se usan radios portátiles y móviles.','Portable and mobile radios are also used.')],
  [L('Solo teléfonos celulares','Only cell phones'),L('El texto habla de radios en UHF o VHF y sistemas de radio.','The text covers UHF or VHF radios and radio systems.')],
  [L('Radios portátiles y móviles en UHF o VHF','Portable and mobile radios on UHF or VHF'),L('Correcto: además de radio digital, repetidores y trunked.','Correct: plus digital radio, repeaters and trunked systems.')],
  [L('Solo radios de aficionados','Only amateur radios'),L('No se mencionan como sistema del departamento.','They are not listed as a department system.')]]},
 {s:'Llamadas',t:'mc',q:L('¿Qué equipo registra el audio de las llamadas de emergencia?','Which equipment records the audio of emergency calls?'),c:1,o:[
  [L('CAD','CAD'),L('Asiste el despacho; no es la grabadora de audio.','It assists dispatch; it is not the audio recorder.')],
  [L('Grabadoras de audio','Audio recorders'),L('Correcto: guardan el audio de las llamadas.','Correct: they store call audio.')],
  [L('AVL','AVL'),L('Localiza las unidades.','It tracks unit locations.')],
  [L('Consolas de comunicación','Communication consoles'),L('Son la estación de trabajo del despachador, no la grabación.','They are the dispatcher’s workstation, not the recording.')]]},
 {s:'Radios',t:'mc',q:L('¿Cuál es una limitación que afecta las comunicaciones internas?','Which is a limitation that affects internal communications?'),c:0,o:[
  [L('Saturación del canal','Channel overload'),L('Correcto: demasiado tráfico impide que pasen los mensajes.','Correct: too much traffic keeps messages from getting through.')],
  [L('Usar un canal de seguridad','Using a safety channel'),L('Los canales asignados ayudan a ordenar las comunicaciones.','Assigned channels help organize communications.')],
  [L('Identificarse al iniciar','Identifying yourself at the start'),L('Es una buena práctica, no una limitación.','It is good practice, not a limitation.')],
  [L('Seguir la cadena de mando','Following the chain of command'),L('Es una pauta de uso, no una limitación.','It is a usage guideline, not a limitation.')]]}]},
{id:'u3',name:L('Construcción de edificaciones','Building construction'),lessons:[
 {id:'a',name:L('Tipos de construcción','Construction types'),
  cards:[
   L('NFPA e IBC clasifican las edificaciones en cinco tipos: I resistente al fuego, II no combustible o de combustión limitada, III ordinaria, IV madera pesada y V estructura de marco de madera.','NFPA and the IBC classify buildings into five types: I fire resistive, II noncombustible or limited combustible, III ordinary, IV heavy timber and V wood frame.'),
   L('Tipo I (concreto armado, acero protegido): la más resistente al colapso. Techos difíciles de penetrar para ventilar y ventanas que pueden no abrirse. Tipo II: materiales más livianos y menor resistencia al fuego, más propensa al colapso que el tipo I.','Type I (reinforced concrete, protected steel): the most collapse resistant. Roofs are hard to cut for ventilation and windows may not open. Type II: lighter materials and lower fire resistance, more prone to collapse than type I.'),
   L('Tipo IV: elementos de madera de gran tamaño, muy estable por su masa. Tipo V: marco de madera con postes de 2x4 o 2x6 y a menudo cerchas prefabricadas.','Type IV: large timber members, very stable because of their mass. Type V: wood frame with 2x4 or 2x6 studs and often prefabricated trusses.')],
  ex:[
   {s:'Tipos de construcción',t:'ma',q:L('Une cada tipo con su nombre.','Match each type with its name.'),pairs:[
    [L('Tipo I','Type I'),L('Resistente al fuego','Fire resistive')],[L('Tipo II','Type II'),L('No combustible','Noncombustible')],[L('Tipo III','Type III'),L('Ordinaria','Ordinary')],[L('Tipo IV','Type IV'),L('Madera pesada','Heavy timber')],[L('Tipo V','Type V'),L('Marco de madera','Wood frame')]],e:L('Los cinco tipos van de la más resistente (I) a la estructura de marco de madera (V).','The five types run from the most resistant (I) to wood frame (V).')},
   {s:'Tipos de construcción',t:'mc',q:L('¿Qué tipo de construcción se considera la más resistente al colapso?','Which construction type is considered the most collapse resistant?'),c:1,o:[
    [L('Tipo II','Type II'),L('Usa materiales más livianos y es más propensa al colapso que el tipo I.','It uses lighter materials and is more collapse-prone than type I.')],
    [L('Tipo I','Type I'),L('Correcto: es la resistente al fuego, con el mayor nivel de protección.','Correct: it is fire resistive, with the highest level of protection.')],
    [L('Tipo III','Type III'),L('Puede tener huecos ocultos que favorecen la propagación.','It can have concealed voids that favor fire spread.')],
    [L('Tipo V','Type V'),L('Es de marco de madera, con la menor masa estructural.','It is wood frame, with the least structural mass.')]]},
   {s:'Tipos de construcción',t:'mc',q:L('¿Por qué la construcción tipo II es más propensa al colapso que la tipo I?','Why is type II construction more collapse-prone than type I?'),c:3,o:[
    [L('Porque sus elementos principales son de madera sin protección','Because its main members are unprotected wood'),L('Es no combustible o de combustión limitada, no de madera.','It is noncombustible or limited combustible, not wood.')],
    [L('Porque sus paredes exteriores son de materiales combustibles ligeros','Because its exterior walls are light combustible materials'),L('La diferencia está en el material y rango de resistencia estructural.','The difference lies in the structural material and rating.')],
    [L('Porque no tiene techo estructural','Because it has no structural roof'),L('Sí tiene techo; suele ser recubrimiento metálico sobre viguetas.','It does have a roof; often metal decking on joists.')],
    [L('Porque usa materiales más livianos y de menor resistencia','Because it uses lighter materials with lower resistance'),L('Correcto: el acero no necesita la misma protección que en el tipo I.','Correct: the steel does not need the same protection as in type I.')]]},
   {s:'Tipos de construcción',t:'mc',q:L('Hay fuego en un edificio tipo I. ¿Qué dificultad de ventilación puedes encontrar?','There is a fire in a type I building. What ventilation difficulty might you face?'),c:0,o:[
    [L('Techos difíciles de penetrar y ventanas que no abren','Roofs hard to cut and windows that will not open'),L('Correcto: es la condición típica de esta construcción.','Correct: this is the typical condition of this construction.')],
    [L('Cerchas de madera expuestas que arden muy rápido en el techo','Exposed wood trusses that burn very fast in the roof'),L('Eso es propio de otros tipos, no del tipo I.','That belongs to other types, not type I.')],
    [L('Un techo que colapsa a los pocos minutos','A roof that collapses within minutes'),L('El tipo I es el más resistente al colapso.','Type I is the most collapse resistant.')],
    [L('Paredes de paneles de yeso que se abren fácil','Drywall walls that open easily'),L('No es la dificultad de ventilación descrita para el tipo I.','It is not the ventilation difficulty described for type I.')]]}]},
 {id:'b',name:L('Elementos y riesgos','Elements and hazards'),
  cards:[
   L('Cercha: elemento de techo o piso formado por triángulos para dar máxima capacidad de carga con poco material. Las cerchas de madera prefabricadas pueden fallar durante un incendio.','Truss: a roof or floor element made of triangles to give maximum load capacity with little material. Prefabricated wood trusses can fail during a fire.'),
   L('Cortafuego: material sólido que limita la propagación vertical y horizontal en espacios huecos. Pared cortafuego: pared resistente que va de los cimientos hasta y a través del techo.','Fireblock: solid material that limits vertical and horizontal spread in hollow spaces. Fire wall: a resistant wall that runs from the foundation to and through the roof.'),
   L('Las paredes exteriores y las cortafuego son las más difíciles de atravesar. Los sótanos son más peligrosos por su entrada y salida limitadas y poca ventilación. Carga muerta: peso permanente de la estructura.','Exterior walls and fire walls are the hardest to breach. Basements are more dangerous because of limited entry and exit and poor ventilation. Dead load: the permanent weight of the structure.')],
  ex:[
   {s:'Elementos y riesgos',t:'mc',q:L('¿Qué riesgo representan las cerchas de madera prefabricadas en un incendio?','What risk do prefabricated wood trusses pose in a fire?'),c:2,o:[
    [L('Ninguno, porque su forma triangular las hace resistentes al fuego','None, because their triangular shape makes them fire resistant'),L('La forma da capacidad de carga, no resistencia al fuego.','The shape gives load capacity, not fire resistance.')],
    [L('Solo fallan por carga viva, nunca por fuego','They fail only from live load, never from fire'),L('El fuego daña las cerchas y causa su falla.','Fire damages trusses and causes them to fail.')],
    [L('Pueden fallar por el fuego y causar un colapso','They can fail from fire and cause a collapse'),L('Correcto: son un riesgo de colapso estructural.','Correct: they are a structural collapse hazard.')],
    [L('Aguantan el fuego mejor que la madera maciza','They withstand fire better than solid timber'),L('Usan menos material, por lo que no resisten mejor.','They use less material, so they do not hold up better.')]]},
   {s:'Elementos y riesgos',t:'mc',q:L('Al forzar la entrada a un área, ¿qué paredes son más difíciles de atravesar?','When forcing entry to an area, which walls are hardest to breach?'),c:1,o:[
    [L('Las interiores de paneles de yeso y madera','Interior drywall and wood walls'),L('Se rompen con facilidad con hacha o pie.','They break easily with an axe or foot.')],
    [L('Las exteriores y las paredes cortafuego','Exterior walls and fire walls'),L('Correcto: son las más resistentes.','Correct: they are the most resistant.')],
    [L('Las divisiones ligeras de madera','Light wood partitions'),L('Son ligeras y de fácil acceso.','They are light and easy to open.')],
    [L('Todas por igual','All of them equally'),L('Las exteriores y las cortafuego son más difíciles.','Exterior and fire walls are harder.')]]},
   {s:'Elementos y riesgos',t:'mc',q:L('¿Por qué un incendio en un sótano puede ser más peligroso que en otros espacios?','Why can a basement fire be more dangerous than one in other spaces?'),c:2,o:[
    [L('Por la altura del espacio, que dificulta usar escaleras','Because of the height of the space, which makes ladders hard to use'),L('Un sótano está bajo el nivel del suelo, no es alto.','A basement is below grade, not tall.')],
    [L('Porque su techo siempre es de tipo V','Because its ceiling is always type V'),L('El tipo de construcción no es la razón.','Construction type is not the reason.')],
    [L('Por entrada y salida limitadas y poca ventilación','Because of limited entry and exit and poor ventilation'),L('Correcto: el calor y el humo se acumulan y las rutas de escape son pocas.','Correct: heat and smoke build up and escape routes are few.')],
    [L('Porque el humo siempre sube y sale solo','Because smoke always rises and leaves by itself'),L('Con ventilación limitada el humo queda atrapado.','With limited ventilation smoke stays trapped.')]]},
   {s:'Elementos y riesgos',t:'ma',q:L('Une cada término con su definición.','Match each term with its definition.'),pairs:[
    [L('Carga muerta','Dead load'),L('Peso permanente de la estructura','Permanent weight of the structure')],[L('Cercha','Truss'),L('Elemento de triángulos para techo o piso','Triangle-based roof or floor element')],[L('Cortafuego','Fireblock'),L('Material sólido que frena el fuego en huecos','Solid material that stops fire in voids')],[L('Pared cortafuego','Fire wall'),L('Pared resistente de los cimientos al techo','Resistant wall from foundation through roof')]],e:L('Cada término describe una pieza distinta de la estructura y de cómo se contiene el fuego.','Each term describes a different part of the structure and how fire is contained.')}]}],
check:[
 {s:'Tipos de construcción',t:'mc',q:L('¿Por qué es muy estable la construcción tipo IV en un incendio?','Why is type IV construction very stable in a fire?'),c:0,o:[
  [L('Por la gran masa de sus elementos de madera','Because of the large mass of its timber members'),L('Correcto: es de madera sólida o laminada de gran tamaño.','Correct: it is large solid or laminated timber.')],
  [L('Porque todos sus elementos son de acero protegido','Because all its members are protected steel'),L('Eso corresponde al tipo I, no al tipo IV.','That is type I, not type IV.')],
  [L('Porque usa cerchas prefabricadas ligeras','Because it uses lightweight prefabricated trusses'),L('Las cerchas ligeras son propias del tipo V.','Lightweight trusses belong to type V.')],
  [L('Porque no contiene materiales combustibles','Because it contains no combustible materials'),L('Usa madera, que es combustible.','It uses timber, which is combustible.')]]},
 {s:'Tipos de construcción',t:'mc',q:L('¿Con qué se asocia la construcción tipo V?','What is type V construction associated with?'),c:3,o:[
  [L('Concreto armado y acero protegido','Reinforced concrete and protected steel'),L('Eso es el tipo I.','That is type I.')],
  [L('Elementos de madera de gran tamaño','Large timber members'),L('Eso es el tipo IV.','That is type IV.')],
  [L('Acero sin protección y techo de recubrimiento metálico','Unprotected steel and a metal-decked roof'),L('Eso es el tipo II.','That is type II.')],
  [L('Marco de madera con postes de 2x4 o 2x6','Wood frame with 2x4 or 2x6 studs'),L('Correcto: se conoce como estructura de marco de madera.','Correct: it is known as wood frame construction.')]]},
 {s:'Elementos y riesgos',t:'mc',q:L('Un techo tiene un jardín sobre el techo. ¿Qué efecto tiene en un incendio?','A roof has a rooftop garden. What effect does it have in a fire?'),c:1,o:[
  [L('Reduce la carga muerta del techo','It reduces the roof’s dead load'),L('La tierra y el agua aumentan la carga muerta.','Soil and water increase the dead load.')],
  [L('Añade carga muerta y puede acelerar la falla','It adds dead load and can speed failure'),L('Correcto: también puede interferir con la ventilación.','Correct: it can also interfere with ventilation.')],
  [L('Mejora la ventilación natural del techo y la salida de humo','It improves natural roof ventilation and smoke exit'),L('Puede interferir con las prácticas de ventilación.','It can interfere with ventilation practices.')],
  [L('No afecta la estructura','It has no effect on the structure'),L('El peso adicional sí afecta al sistema del techo.','The added weight does affect the roof system.')]]}]},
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

const SKEN={'Organización':'Organization','Seguridad':'Safety','Llamadas':'Calls','Radios':'Radios','Tipos de construcción':'Construction types','Elementos y riesgos':'Elements and hazards','Fuego básico':'Fire basics','Humo y gases':'Smoke and gases','Comportamiento del fuego':'Fire behavior','EPP':'PPE','SCBA':'SCBA'};
