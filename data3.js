// Stage 1 expansion: lessons go to 8 questions each; practice pools grow. Loaded after data2.js.
const XL=(id,li,qs)=>UNITS.find(u=>u.id===id).lessons[li].ex.push(...qs);
const XP=(id,qs)=>{const u=UNITS.find(x=>x.id===id);u.pool=(u.pool||[]).concat(qs)};
// ===== Unit 1: Fire service and safety
XL('u1',0,[
 Q('Organización','Recibes órdenes contradictorias de dos supervisores distintos. ¿Qué principio se rompe?','You get conflicting orders from two different supervisors. Which principle is broken?',0,[
  ['La unidad de mando','Unity of command','Correcto: cada persona debe informar a un solo supervisor.','Correct: each person must report to one supervisor.'],
  ['El alcance de control','Span of control','Es el número de personas que un supervisor dirige.','It is the number of people a supervisor directs.'],
  ['La división del trabajo','Division of labor','Es el reparto de tareas, no a quién se responde.','It is the splitting of tasks, not who you answer to.'],
  ['La autoridad competente','Authority having jurisdiction','Es quien define los servicios de la comunidad.','It defines the community’s services.']]),
 Q('Organización','¿Cuál es un área funcional típica de un departamento de bomberos?','Which is a typical functional area of a fire department?',2,[
  ['Urbanismo','Urban planning','No es un área funcional del departamento.','It is not a department functional area.'],
  ['Finanzas municipales','Municipal finance','Pertenece al gobierno local, no al departamento.','It belongs to local government, not the department.'],
  ['Capacitación','Training','Correcto: junto con operaciones, prevención, administración y mantenimiento.','Correct: with operations, prevention, administration and maintenance.'],
  ['Salud pública','Public health','No es un área funcional del departamento.','It is not a department functional area.']]),
 Q('Organización','¿Qué formas puede tener un departamento de bomberos?','What forms can a fire department take?',1,[
  ['Solo departamentos municipales de ciudad','Only city municipal departments','También hay distritos rurales y cuerpos voluntarios.','There are also rural districts and volunteer bodies.'],
  ['Municipal, distrito rural o cuerpo voluntario','Municipal, rural district or volunteer body','Correcto: son las formas más comunes.','Correct: these are the most common forms.'],
  ['Solo departamentos estatales de cobertura amplia','Only state departments with wide coverage','No es la única forma.','It is not the only form.'],
  ['Solo cuerpos militares de ingeniería','Only military engineering corps','No es la forma habitual.','It is not the usual form.']]),
 Q('Organización','¿Cómo coordinan los departamentos con otras agencias?','How do fire departments coordinate with other agencies?',3,[
  ['Cada agencia opera por separado, sin intercambiar información','Each agency works separately, sharing no information','Se coordinan con policía, servicios médicos y protección civil.','They coordinate with police, EMS and civil protection.'],
  ['Solo con avisos escritos enviados al final del incidente','Only with written notices sent at the end of the incident','La coordinación ocurre antes y durante el incidente.','Coordination happens before and during the incident.'],
  ['Solo con agencias federales de protección civil','Only with federal civil protection agencies','Incluye entidades locales, estatales y federales.','It includes local, state and federal bodies.'],
  ['Con planes de respuesta mutua y coordinación con la policía','With mutual response plans and coordination with police','Correcto: también con protección civil.','Correct: also with civil protection.']])]);
XL('u1',1,[
 Q('Seguridad','¿Qué significa TEPT?','What does PTSD stand for in this context?',1,[
  ['Trastorno de estrés por temperatura','Heat stress disorder','El estrés térmico es otro problema distinto.','Heat stress is a different problem.'],
  ['Trastorno de estrés postraumático','Post-traumatic stress disorder','Correcto: es una de las enfermedades comunes en bomberos.','Correct: it is one of the common illnesses in firefighters.'],
  ['Técnica de evaluación y protección','Assessment and protection technique','No es un término de salud del bombero.','It is not a firefighter health term.'],
  ['Trastorno de tensión postural','Postural tension disorder','No es el significado de TEPT.','That is not what TEPT means.']]),
 Q('Seguridad','En una escena de incendio estructural, ¿qué haces para trabajar con seguridad?','At a structure fire scene, what do you do to work safely?',0,[
  ['Establecer zonas de control y mantener la rendición de cuentas','Set control zones and keep accountability','Correcto: también EPP completo con SCBA y evaluación estructural continua.','Correct: also full PPE with SCBA and ongoing structural evaluation.'],
  ['Entrar sin SCBA si el humo parece ligero y el fuego pequeño','Enter without SCBA if smoke seems light and the fire small','El humo ligero también es tóxico.','Light smoke is also toxic.'],
  ['Evaluar la estructura una sola vez, al llegar a la escena','Assess the structure once, on arrival at the scene','La evaluación debe ser continua.','Evaluation must be continuous.'],
  ['Suspender la rendición de cuentas para ganar tiempo','Suspend accountability to save time','La rendición de cuentas protege a todo el personal.','Accountability protects all personnel.']]),
 Q('Seguridad','¿Qué ofrecen los programas de asistencia a los integrantes del departamento?','What do member assistance programs offer?',2,[
  ['Solo capacitación técnica en rescate y extinción','Only technical training in rescue and firefighting','Ofrecen apoyo personal, no solo técnico.','They offer personal support, not just technical.'],
  ['Solo reembolso de equipo personal comprado por el bombero','Only reimbursement of personal gear the firefighter bought','No es su función principal.','It is not their main role.'],
  ['Apoyo psicológico, asesoría financiera y manejo del estrés','Psychological support, financial advice and stress management','Correcto: refuerzan el bienestar emocional y social.','Correct: they strengthen emotional and social wellbeing.'],
  ['Solo descuentos en gimnasios y tiendas deportivas','Only gym and sporting goods discounts','Es parte de acondicionamiento, no de asistencia.','It belongs to fitness, not assistance.']]),
 Q('Seguridad','¿Qué efecto tienen la condición física y los hábitos saludables?','What effect do fitness and healthy habits have?',3,[
  ['Solo mejoran la apariencia física del bombero','They only improve the firefighter’s physical appearance','Mejoran el rendimiento y la seguridad.','They improve performance and safety.'],
  ['Reemplazan el uso del EPP en incendios pequeños','They replace the use of PPE at small fires','El EPP sigue siendo obligatorio.','PPE remains mandatory.'],
  ['Eliminan la necesidad de rehabilitación','They remove the need for rehabilitation','La rehabilitación en la escena sigue siendo necesaria.','Rehabilitation at the scene is still needed.'],
  ['Mejoran la resistencia y reducen lesiones','They improve endurance and reduce injuries','Correcto: además aceleran la recuperación.','Correct: they also speed recovery.']])]);
XP('u1',[
 Q('Organización','¿En qué se diferencia el bombero II del bombero I?','How does a Firefighter II differ from a Firefighter I?',1,[
  ['Trabaja siempre solo, sin equipo','Always works alone, without a crew','Ambos trabajan en equipo y bajo supervisión.','Both work in teams and under supervision.'],
  ['Coordina personal y realiza tareas de extinción más complejas','Coordinates personnel and does more complex firefighting tasks','Correcto: también asume y transfiere el mando.','Correct: also takes and transfers command.'],
  ['Solo tiene más antigüedad, con igual capacitación','Only has more seniority, with equal training','El nivel II tiene capacitación adicional.','Level II has additional training.'],
  ['Es el único que usa SCBA','Is the only one who uses SCBA','Ambos niveles usan SCBA.','Both levels use SCBA.']]),
 Q('Organización','¿Bajo la supervisión de quién trabaja un bombero I?','Under whose supervision does a Firefighter I work?',0,[
  ['De un bombero II o un oficial de compañía','A Firefighter II or a company officer','Correcto: es supervisión directa.','Correct: it is direct supervision.'],
  ['Solo del jefe del departamento','Only the department chief','Responde a su supervisor directo en la cadena de mando.','He answers to his direct supervisor in the chain of command.'],
  ['De nadie, si ya tiene experiencia','No one, if experienced','Siempre trabaja bajo supervisión directa.','He always works under direct supervision.'],
  ['De cualquier voluntario presente','Any volunteer present','La supervisión la ejerce un bombero II u oficial.','Supervision is by a Firefighter II or officer.']]),
 Q('Seguridad','¿Qué norma NFPA establece los requisitos médicos del programa médico ocupacional?','Which NFPA standard sets the medical requirements of the occupational medical program?',2,[
  ['NFPA 1001','NFPA 1001','Fija las calificaciones profesionales del bombero.','It sets firefighter professional qualifications.'],
  ['NFPA 1710','NFPA 1710','Trata de organización y despacho de bomberos de carrera.','It covers career department organization and dispatch.'],
  ['NFPA 1582','NFPA 1582','Correcto: es el estándar del programa médico ocupacional.','Correct: it is the occupational medical program standard.'],
  ['NFPA 1962','NFPA 1962','Trata del uso, prueba e inspección de mangueras.','It covers hose use, testing and inspection.']]),
 Q('Seguridad','¿Qué norma define los requisitos de materiales peligrosos que debe cumplir un bombero?','Which standard sets the hazardous materials requirements a firefighter must meet?',3,[
  ['NFPA 1500','NFPA 1500','Es el programa de salud y seguridad ocupacional.','It is the occupational safety and health program.'],
  ['NFPA 1851','NFPA 1851','Trata del cuidado y mantenimiento del EPP.','It covers PPE care and maintenance.'],
  ['NFPA 1983','NFPA 1983','Trata de cuerdas y equipos de rescate.','It covers rope and rescue equipment.'],
  ['NFPA 1072','NFPA 1072','Correcto: NFPA 1001 lo exige además de sus propios criterios.','Correct: NFPA 1001 requires it in addition to its own criteria.']]),
 MA('Organización','Une cada norma con las personas que califica.','Match each standard with the people it qualifies.',[[['NFPA 1001','NFPA 1001'],['Bomberos','Firefighters']],[['NFPA 1021','NFPA 1021'],['Oficiales de bomberos','Fire officers']],[['NFPA 1031','NFPA 1031'],['Inspectores de incendios','Fire inspectors']],[['NFPA 1033','NFPA 1033'],['Investigadores de incendios','Fire investigators']]],'Cada norma califica a un puesto distinto del servicio.','Each standard qualifies a different role in the service.'),
 Q('Organización','¿Cómo puede ser un departamento voluntario?','How can a volunteer department be organized?',1,[
  ['Siempre dependiente del gobierno federal y con salario fijo','Always dependent on the federal government with fixed pay','No es siempre federal ni con salario fijo.','It is not always federal or fixed-pay.'],
  ['Supervisado por el gobierno local o independiente con junta electa','Overseen by local government or independent with an elected board','Correcto: muchos no tienen personal permanente.','Correct: many have no permanent staff.'],
  ['Siempre con personal permanente que vive en la estación','Always with permanent staff living at the station','Muchos no cuentan con personal permanente.','Many have no permanent staff.'],
  ['Siempre pagado por hora de servicio en la escena','Always paid by the hour of service at the scene','Los voluntarios no reciben salario por hora.','Volunteers are not paid an hourly wage.']]),
 Q('Organización','¿Qué es un departamento de bomberos combinado?','What is a combination fire department?',0,[
  ['Uno con bomberos profesionales y voluntarios','One with career and volunteer firefighters','Correcto: en Canadá se llama compuesto.','Correct: in Canada it is called composite.'],
  ['Uno que combina varios municipios en uno','One that merges several municipalities','No se define por la unión de municipios.','It is not defined by merging municipalities.'],
  ['Uno con camión y ambulancia únicamente','One with only a truck and an ambulance','No se define por el tipo de unidades.','It is not defined by unit types.'],
  ['Uno que atiende fuegos forestales y urbanos','One that handles wildland and urban fires','No se define por el tipo de incendio.','It is not defined by fire type.']]),
 MA('Organización','Une cada especialista con su función.','Match each specialist with their role.',[[['Operador/conductor','Driver/operator'],['Conduce vehículos contra incendios','Drives fire apparatus']],[['Técnico en materiales peligrosos','Hazmat technician'],['Controla emergencias con materiales peligrosos','Controls hazardous materials emergencies']],[['Técnico en rescate','Rescue technician'],['Rescata en áreas especializadas como ángulos altos','Rescues in specialized areas such as high angles']],[['Bombero forestal','Wildland firefighter'],['Extingue incendios de cobertura vegetal','Fights vegetation fires']]],'Cada puesto tiene entrenamiento y funciones propias.','Each role has its own training and duties.'),
 Q('Organización','¿Quién suele imponer la misión de un departamento de bomberos?','Who usually sets the mission of a fire department?',2,[
  ['El jefe de cada estación','Each station chief','No define la misión legal del departamento.','He does not set the department’s legal mission.'],
  ['La NFPA mediante sus normas','The NFPA through its standards','La NFPA emite normas, no establece departamentos.','NFPA issues standards; it does not establish departments.'],
  ['Una ley u ordenanza local','A local law or ordinance','Correcto: depende del mandato legal y de la comunidad.','Correct: it depends on the legal mandate and community.'],
  ['Una asociación de bomberos','A firefighters’ association','No establece el mandato legal.','It does not set the legal mandate.']]),
 Q('Organización','¿Qué es la cadena de mando?','What is the chain of command?',1,[
  ['El número máximo de personas que un supervisor dirige','The maximum number of people a supervisor directs','Eso es el alcance de control.','That is span of control.'],
  ['La línea formal de autoridad, responsabilidad y comunicación','The formal line of authority, responsibility and communication','Correcto: ayuda a asegurar la unidad de mando.','Correct: it helps ensure unity of command.'],
  ['Que cada persona informa a un solo supervisor','That each person reports to one supervisor','Eso es la unidad de mando.','That is unity of command.'],
  ['El reparto de un trabajo grande en tareas','Splitting a big job into tasks','Eso es la división del trabajo.','That is division of labor.']]),
 Q('Organización','¿Cuál es el rango típico del alcance de control?','What is the typical range of span of control?',2,[
  ['De uno a dos subordinados','One to two subordinates','Es demasiado pequeño.','It is too small.'],
  ['De ocho a doce subordinados','Eight to twelve subordinates','Es demasiado grande.','It is too large.'],
  ['De tres a siete subordinados','Three to seven subordinates','Correcto: cinco es lo óptimo.','Correct: five is optimal.'],
  ['De diez a quince subordinados','Ten to fifteen subordinates','Es demasiado grande.','It is too large.']]),
 Q('Seguridad','¿Cuál es un ejemplo de regulación escrita que afecta a los bomberos?','Which is an example of written regulation affecting firefighters?',3,[
  ['Las tradiciones del turno','Shift traditions','No son regulaciones escritas.','They are not written regulations.'],
  ['Acuerdos verbales entre compañeros','Verbal agreements among teammates','No son regulaciones escritas.','They are not written regulations.'],
  ['Consejos del jefe de estación sin registro','The station chief’s unrecorded advice','No son regulaciones escritas.','They are not written regulations.'],
  ['Normas NFPA y códigos de incendios','NFPA standards and fire codes','Correcto: también OSHA y políticas del departamento.','Correct: also OSHA and department policies.']]),
 Q('Seguridad','¿Qué hacen los programas de salud y bienestar del departamento?','What do department health and wellness programs do?',0,[
  ['Promueven hábitos saludables y atención médica','They promote healthy habits and medical care','Correcto: incluyen acondicionamiento físico y monitoreo de exposición.','Correct: they include fitness and exposure monitoring.'],
  ['Sustituyen los exámenes médicos periódicos','Replace periodic medical exams','Los exámenes se mantienen.','Exams remain.'],
  ['Solo se aplican tras una lesión grave','Apply only after a serious injury','Son preventivos.','They are preventive.'],
  ['Solo cubren a los oficiales','Cover only officers','Cubren a todo el personal.','They cover all personnel.']]),
 Q('Seguridad','¿Qué ayuda a evitar lesiones al tripular un camión?','What helps prevent injuries when riding apparatus?',3,[
  ['Ponerse el EPP durante el trayecto','Putting on PPE en route','No se debe vestir el EPP en movimiento.','PPE must not be donned while moving.'],
  ['Desabrochar el cinturón al llegar a la calle','Unbuckling when you reach the street','Se mantiene hasta que el camión se detenga.','It stays on until the truck stops.'],
  ['Evitar hablar con el conductor','Avoiding talking with the driver','Se mantiene comunicación constante con el conductor.','Constant communication with the driver is kept.'],
  ['Cinturón puesto y respetar los protocolos de circulación','Seat belt on and following traffic protocols','Correcto: y mantener comunicación con el conductor.','Correct: and keep communication with the driver.']])]);
// ===== Unit 2: Communications
XL('u2',0,[
 Q('Llamadas','Además del 911, ¿qué otros medios pueden avisar de una emergencia?','Besides 911, what other means can report an emergency?',1,[
  ['Solo cartas al departamento','Letters to the department only','No es un medio de emergencia.','It is not an emergency channel.'],
  ['Alarmas automáticas y alertas móviles','Automatic alarms and mobile alerts','Correcto: también llegan al centro de despacho.','Correct: they also reach the dispatch center.'],
  ['Solo visitas a la estación','Station walk-ins only','No son el medio principal.','They are not the main channel.'],
  ['Solo avisos de vecinos por radio personal','Neighbor notices by personal radio only','No es un sistema del departamento.','It is not a department system.']]),
 Q('Llamadas','El despachador necesita ver dónde están las unidades en el mapa. ¿Qué sistema usa?','The dispatcher needs to see where units are on the map. Which system is used?',3,[
  ['Una grabadora de audio de las llamadas','An audio recorder for the calls','Solo registra el audio.','It only records audio.'],
  ['Una alarma automática','An automatic alarm','Avisa de una emergencia, no ubica unidades.','It reports an emergency, not unit positions.'],
  ['La línea telefónica 911','The 911 phone line','Recibe llamadas, no ubica unidades.','It receives calls, not unit positions.'],
  ['Un sistema de localización AVL','An AVL tracking system','Correcto: muestra la posición de las unidades.','Correct: it shows unit positions.']]),
 Q('Llamadas','¿Qué tono se mantiene al atender una llamada que no es de emergencia?','What tone is kept when handling a non-emergency call?',0,[
  ['Profesional y cortés','Professional and courteous','Correcto: aunque la llamada no sea urgente.','Correct: even though the call is not urgent.'],
  ['Informal y relajado','Casual and relaxed','El tono debe seguir siendo profesional.','The tone must stay professional.'],
  ['Apresurado para terminar pronto','Rushed to finish soon','Se atiende con cortesía y eficiencia.','It is handled with courtesy and efficiency.'],
  ['Seco para que no llame de nuevo','Curt so they do not call again','Se mantiene la cortesía.','Courtesy is kept.']]),
 OR('Llamadas','Ordena el manejo de una llamada de emergencia.','Put emergency call handling in order.',[['Recibe la llamada con calma','Take the call calmly'],['Usa preguntas guía para la información crítica','Use guide questions for the critical information'],['Despacha los recursos apropiados con claridad','Dispatch the appropriate resources clearly']],'Primero escuchas con calma, luego obtienes la información crítica y al final despachas.','You first listen calmly, then get the critical information, and dispatch last.')]);
XL('u2',1,[
 Q('Radios','¿En qué frecuencias operan los radios portátiles y móviles del departamento?','On which frequencies do department portable and mobile radios operate?',2,[
  ['AM y FM comerciales','Commercial AM and FM','No son las frecuencias de los radios del servicio.','They are not the service radios’ frequencies.'],
  ['Wi-Fi y Bluetooth','Wi-Fi and Bluetooth','No son frecuencias de radio de despacho.','They are not dispatch radio frequencies.'],
  ['UHF o VHF','UHF or VHF','Correcto: además hay radio digital, repetidores y sistemas trunked.','Correct: plus digital radio, repeaters and trunked systems.'],
  ['Solo satelitales','Satellite only','No es lo habitual para comunicaciones internas.','It is not the usual choice for internal communications.']]),
 Q('Radios','Falla un repetidor del sistema. ¿Qué limitación enfrentas?','A system repeater fails. What limitation do you face?',1,[
  ['El ruido ambiental sube','Ambient noise rises','No tiene relación con el repetidor.','It is unrelated to the repeater.'],
  ['Se afectan las comunicaciones que dependían de él','Communications that depended on it are affected','Correcto: es una de las limitaciones internas.','Correct: it is one of the internal limitations.'],
  ['Los radios cambian de frecuencia solos','Radios change frequency by themselves','No ocurre por la falla de un repetidor.','It does not happen from a repeater failure.'],
  ['Solo se pierde la grabación del audio','Only audio recording is lost','Se afecta la comunicación misma.','Communication itself is affected.']]),
 Q('Radios','Hablas con el micrófono mal colocado. ¿Qué pasa?','You talk with the microphone badly placed. What happens?',3,[
  ['Se mejora la claridad','Clarity improves','Un micrófono mal colocado la reduce.','A badly placed microphone reduces it.'],
  ['Se cambia el canal automáticamente','The channel changes automatically','No ocurre eso.','That does not happen.'],
  ['Se agota la batería al instante','The battery dies instantly','No es el efecto descrito.','It is not the described effect.'],
  ['El mensaje se entiende peor','The message is harder to understand','Correcto: es un caso de uso incorrecto del equipo.','Correct: it is a case of incorrect equipment use.']]),
 Q('Radios','Antes de transmitir un mensaje, ¿qué haces?','Before you transmit a message, what do you do?',0,[
  ['Me identifico y hablo claro y conciso','Identify myself and speak clearly and briefly','Correcto: es una pauta del departamento.','Correct: it is a department guideline.'],
  ['Hablo por encima de otros si es urgente','Talk over others if urgent','Se evita hablar simultáneamente.','Talking simultaneously is avoided.'],
  ['Uso apodos para que me reconozcan','Use nicknames so people recognize me','Se usa lenguaje profesional y códigos establecidos.','Professional language and established codes are used.'],
  ['Espero a que alguien me pregunte','Wait for someone to ask me','Se transmite siguiendo la cadena de mando.','You transmit following the chain of command.']])]);
XP('u2',[
 Q('Radios','¿Qué tipo de lenguaje se usa al transmitir por radio?','What type of language is used when transmitting by radio?',1,[
  ['Coloquial, con bromas entre compañeros','Casual, with jokes among teammates','Se usa lenguaje profesional.','Professional language is used.'],
  ['Profesional, con códigos establecidos','Professional, with established codes','Correcto: reduce confusión y tiempo en el aire.','Correct: it reduces confusion and airtime.'],
  ['Extenso, con todos los detalles posibles','Lengthy, with every possible detail','Se habla con claridad y concisión.','You speak clearly and concisely.'],
  ['Cualquiera, mientras se entienda','Any, as long as it is understood','Se usan códigos y lenguaje profesional.','Codes and professional language are used.']]),
 Q('Radios','¿A quién se transmite un mensaje operativo según las pautas?','Who is an operational message sent to, per the guidelines?',2,[
  ['A cualquier radio que escuche','Any radio that hears it','Se sigue la cadena de mando.','The chain of command is followed.'],
  ['Solo al despacho central','Only the central dispatch','Se sigue la cadena de mando.','The chain of command is followed.'],
  ['Siguiendo la cadena de mando','Following the chain of command','Correcto: así se ordena la información.','Correct: this keeps information orderly.'],
  ['Al compañero más cercano','The nearest teammate','Puede no ser quien debe recibirlo.','He may not be the one who should receive it.']]),
 MA('Radios','Une cada limitación con su descripción.','Match each limitation with its description.',[[['Zona muerta','Dead zone'],['Lugar sin cobertura de radio','Place with no radio coverage']],[['Saturación del canal','Channel overload'],['Demasiado tráfico en el canal','Too much traffic on the channel']],[['Ruido ambiental','Ambient noise'],['Sonido que tapa la voz','Sound that drowns out the voice']],[['Batería baja','Low battery'],['Mal uso del equipo','Misuse of the equipment']]],'Cada limitación afecta a la comunicación de un modo distinto.','Each limitation affects communication differently.'),
 Q('Radios','¿Por qué las estructuras metálicas afectan al radio?','Why do metal structures affect radio?',0,[
  ['Causan interferencia y zonas muertas','They cause interference and dead zones','Correcto: igual que las estructuras subterráneas.','Correct: just like underground structures.'],
  ['Aumentan el alcance de la señal de radio','They increase the radio signal range','Lo reducen o bloquean.','They reduce or block it.'],
  ['Descargan la batería del radio','They drain the radio battery','No es el efecto descrito.','It is not the described effect.'],
  ['Cambian el canal asignado','They change the assigned channel','No es el efecto descrito.','It is not the described effect.']]),
 Q('Radios','¿Qué canales asignados existen en un incidente?','Which assigned channels exist at an incident?',3,[
  ['Solo uno de uso común','Only one for common use','Se asignan varios canales según la función.','Several channels are assigned by function.'],
  ['Uno por cada bombero','One for each firefighter','No es el esquema del departamento.','That is not the department scheme.'],
  ['Solo de despacho y de pruebas','Only dispatch and test','Hay canales de comando, apoyo y seguridad.','There are command, support and safety channels.'],
  ['Comando, operaciones, apoyo y seguridad','Command, operations, support and safety','Correcto: ordenan el tráfico del incidente.','Correct: they organize incident traffic.']]),
 Q('Llamadas','¿Qué equipo permite al despachador manejar varias comunicaciones desde una estación de trabajo?','What equipment lets a dispatcher handle several communications from one workstation?',1,[
  ['Una alarma automática','An automatic alarm','Solo avisa de una emergencia.','It only reports an emergency.'],
  ['Una consola de comunicación','A communications console','Correcto: es su estación de trabajo.','Correct: it is the dispatcher’s workstation.'],
  ['Un radio portátil','A portable radio','Es el equipo de campo del bombero.','It is the firefighter’s field equipment.'],
  ['Un sistema AVL','An AVL system','Localiza unidades, no es la consola.','It tracks units; it is not the console.']]),
 Q('Llamadas','¿Qué información sobre riesgos es útil pedir al que llama?','What hazard information is useful to ask the caller?',2,[
  ['Su opinión sobre la causa del incidente','Their opinion on the cause of the incident','No ayuda a despachar los recursos.','It does not help dispatch resources.'],
  ['El nombre del dueño del inmueble','The property owner’s name','No es información crítica.','It is not critical information.'],
  ['Si hay peligros presentes en el lugar','Whether hazards are present at the scene','Correcto: es parte de la información crítica.','Correct: it is part of the critical information.'],
  ['La edad de quien llama','The caller’s age','No es información crítica.','It is not critical information.']]),
 Q('Llamadas','Una llamada no urgente exige un trámite que no te corresponde. ¿Qué haces?','A non-urgent call needs a procedure that is not yours. What do you do?',0,[
  ['La transfiero siguiendo el protocolo','Transfer it following protocol','Correcto: sin interferir con las emergencias.','Correct: without interfering with emergencies.'],
  ['La cuelgo sin registrar nada','Hang up without logging anything','Debe registrarse.','It must be logged.'],
  ['Dejo en espera una emergencia para resolverla','Put an emergency on hold to solve it','Las emergencias tienen prioridad.','Emergencies take priority.'],
  ['Prometo algo que no puedo cumplir','Promise something I cannot deliver','Debe seguir los protocolos del departamento.','It must follow department protocols.']]),
 Q('Llamadas','¿Qué debe hacer un despachador al enviar los recursos?','What must a dispatcher do when sending resources?',3,[
  ['Hacerlo en voz baja y sin repetir','Do it quietly and without repeating','Debe ser claro y ordenado.','It must be clear and orderly.'],
  ['Enviar todas las unidades por precaución','Send every unit as a precaution','Se envían los recursos apropiados.','The appropriate resources are sent.'],
  ['Esperar a que llegue la primera unidad','Wait until the first unit arrives','Se despacha de forma rápida.','Dispatch is quick.'],
  ['Despacharlos de manera clara, rápida y ordenada','Dispatch them clearly, quickly and in order','Correcto: es la pauta del texto.','Correct: this is the guideline in the text.']])]);
