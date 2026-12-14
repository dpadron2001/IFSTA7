// Batch 4: units 9 (forcible entry), 10 (search and rescue), 11 (ventilation).
UNITS.push(
{id:'u9',name:L('Entrada forzada','Forcible entry'),lessons:[
 {id:'a',name:L('Herramientas de entrada forzada','Forcible entry tools'),
  cards:[
   L('Las herramientas de entrada forzada son de cuatro categorías: corte, palanca, empujar o halar, y golpe. Las hachas son las herramientas de corte más comunes: de cabeza de pico (6 u 8 lb) y de cabeza plana.','Forcible entry tools fall into four categories: cutting, prying, pushing or pulling, and striking. Axes are the most common cutting tools: pick-head (6 or 8 lb) and flat-head.'),
   L('La herramienta Halligan y la pata de cabra son herramientas de palanca; usan fuerza y punto de apoyo. La cara plana del hacha de cabeza plana sirve para golpear otra herramienta y forzarla dentro de un marco.','The Halligan tool and the crowbar are prying tools; they use force and a fulcrum. The flat face of the flat-head axe is used to strike another tool and drive it into a frame.'),
   L('Transporte: hacha con la hoja hacia abajo o cubierta; herramientas de palanca con el extremo funcional hacia abajo; pértigas en vertical; herramientas eléctricas desconectadas y aseguradas. Se limpian y mantienen para evitar corrosión y detectar daños.','Carrying: axe with the blade down or covered; prying tools with the working end down; pike poles upright; power tools disconnected and secured. They are cleaned and maintained to prevent corrosion and spot damage.')],
  ex:[
   Q('Herramientas','¿Cuáles son las cuatro categorías de herramientas de entrada forzada?','What are the four categories of forcible entry tools?',2,[
    ['Corte, soldadura, golpe y remoción','Cutting, welding, striking and removal','No son las categorías del texto.','They are not the text’s categories.'],
    ['Palanca, bombeo, golpe y corte','Prying, pumping, striking and cutting','El bombeo no es una categoría.','Pumping is not a category.'],
    ['Corte, palanca, empujar o halar y golpe','Cutting, prying, pushing or pulling and striking','Correcto: se combinan según la puerta o la cerradura.','Correct: they are combined by door or lock.'],
    ['Corte, ventilación, palanca y golpe','Cutting, ventilation, prying and striking','La ventilación no es una categoría de herramienta.','Ventilation is not a tool category.']]),
   MA('Herramientas','Une cada herramienta con su categoría.','Match each tool with its category.',[[['Hacha de cabeza de pico','Pick-head axe'],['Corte','Cutting']],[['Herramienta Halligan','Halligan tool'],['Palanca','Prying']],[['Pértiga','Pike pole'],['Empujar o halar','Pushing or pulling']],[['Marro o mazo','Maul or sledge'],['Golpe','Striking']]],'Cada herramienta se agrupa por la acción principal que realiza.','Each tool is grouped by the main action it performs.'),
   Q('Herramientas','¿Cómo se transporta un hacha?','How is an axe carried?',0,[
    ['Con la hoja hacia abajo o cubierta','With the blade down or covered','Correcto: así se evita lesionar a otros.','Correct: this avoids injuring others.'],
    ['Con la hoja hacia arriba para verla mejor','With the blade up so you can see it','Aumenta el riesgo de corte para ti y los demás.','It raises cutting risk for you and others.'],
    ['Sobre el hombro, con la hoja hacia atrás','On the shoulder, blade to the rear','Puede golpear a quien venga detrás.','It can strike someone behind you.'],
    ['Colgada del cinturón sin cubierta','Hanging from the belt uncovered','La hoja queda expuesta.','The blade stays exposed.']]),
   Q('Herramientas','¿Cómo se lleva una herramienta de palanca?','How is a prying tool carried?',1,[
    ['Con el extremo funcional hacia arriba','With the working end up','Podría golpear a alguien o algo.','It could strike someone or something.'],
    ['Con el extremo funcional hacia abajo','With the working end down','Correcto: o en la mano de un lado.','Correct: or in the hand at your side.'],
    ['Apoyada sobre el casco','Resting on the helmet','No es la forma indicada.','That is not the stated way.'],
    ['Arrastrándola por el suelo','Dragging it on the ground','No es la forma indicada.','That is not the stated way.']]),
   Q('Herramientas','¿Cómo se transportan las herramientas eléctricas?','How are power tools carried?',3,[
    ['Encendidas, para ahorrar tiempo','Running, to save time','Es peligroso.','It is dangerous.'],
    ['En vacío pero con la cuchilla girando','Idling with the blade spinning','Es peligroso.','It is dangerous.'],
    ['Sobre el hombro sin asegurarlas','On the shoulder, unsecured','Deben ir aseguradas.','They must be secured.'],
    ['Desconectadas y aseguradas','Disconnected and secured','Correcto: se usan correas si es posible.','Correct: straps are used if possible.']]),
   Q('Herramientas','¿Para qué sirve la cara plana del hacha de cabeza plana?','What is the flat face of the flat-head axe used for?',2,[
    ['Para cortar cables de acero en el marco','To cut steel cables at the frame','Para cortar se usa el filo.','The edge is used to cut.'],
    ['Para levantar cerraduras de la puerta','To lift the door’s locks','No es su función.','That is not its function.'],
    ['Para golpear otra herramienta en el marco','To strike another tool at the frame','Correcto: junto con la Halligan forma las "irons".','Correct: together with the Halligan it forms the "irons".'],
    ['Para medir el ancho y alto de la puerta','To measure the door’s width and height','No es su función.','That is not its function.']]),
   Q('Herramientas','¿Por qué se limpian y mantienen regularmente las herramientas de entrada forzada?','Why are forcible entry tools cleaned and maintained regularly?',1,[
    ['Solo para que luzcan bien en la estación','Only so they look good at the station','Es por funcionalidad y seguridad.','It is for function and safety.'],
    ['Para evitar corrosión y detectar daños','To prevent corrosion and spot damage','Correcto: además prolonga su vida útil.','Correct: it also extends their service life.'],
    ['Para que pesen menos y se carguen más fácil','So they weigh less and are easier to carry','No cambia su peso.','It does not change weight.'],
    ['Para que no hagan ruido al usarlas','So they make no noise when used','No es el objetivo.','That is not the goal.']]),
   Q('Herramientas','¿Qué factores se consideran al decidir dónde y cómo forzar la entrada?','What factors are considered when deciding where and how to force entry?',0,[
    ['Ubicación del fuego, estructura, víctimas y cerradura','Fire location, structure, victims and lock','Correcto: también la seguridad del equipo.','Correct: also crew safety.'],
    ['Solo el color y el tamaño de la puerta principal','Only the color and size of the main door','No determina el método.','It does not decide the method.'],
    ['Solo la hora del día y el clima del momento','Only the time of day and the weather at the moment','No determina el método.','It does not decide the method.'],
    ['Solo la marca y el modelo de la cerradura','Only the lock’s brand and model','No es el único factor.','It is not the only factor.']])]},
 {id:'b',name:L('Puertas, cerraduras, ventanas y paredes','Doors, locks, windows and walls'),
  cards:[
   L('Antes de forzar, busca la opción menos destructiva: comprobar si la puerta está sin seguro o usar la llave de una caja de seguridad, si existe. Observa el sentido de apertura (hacia adentro o afuera), el marco y el tipo de cerradura.','Before forcing, look for the least destructive option: check whether the door is unlocked or use the key from a lock box, if present. Note the swing direction (inward or outward), the frame and the lock type.'),
   L('Cerraduras comunes: de embutir, de cilindro, de pestillo, electrónicas, candados, barras transversales y multipunto. Para puertas abatibles se usa golpe y palanca (Halligan con hacha). Los cortapernos pueden cortar algunos grilletes de candado.','Common locks: mortise, cylinder, latch, electronic, padlocks, cross bars and multipoint. For swinging doors, strike and pry is used (Halligan with axe). Bolt cutters can cut some padlock shackles.'),
   L('Las puertas cortafuego contienen el fuego: si las fuerzas, vuelve a cerrarlas. Las paredes exteriores son más resistentes que las interiores de paneles de yeso. En las ventanas se rompe el vidrio con hacha o se cortan marcos y barrotes con sierras o separadores.','Fire doors contain fire: if you force them, close them again. Exterior walls are tougher than interior drywall walls. On windows you break glass with an axe or cut frames and bars with saws or spreaders.')],
  ex:[
   Q('Puertas y cerraduras','Llegas a una puerta cerrada. ¿Qué intentas antes de forzarla?','You reach a closed door. What do you try before forcing it?',3,[
    ['Derribarla de inmediato con el hacha','Break it down at once with the axe','Se prefiere la opción menos destructiva.','The least destructive option is preferred.'],
    ['Cortar el marco con una sierra de poder','Cut the frame with a power saw','Es más destructivo.','It is more destructive.'],
    ['Romper la ventana más cercana a la puerta','Break the window nearest the door','Es más destructivo y afecta la ventilación.','It is more destructive and affects ventilation.'],
    ['Comprobar si está sin seguro o usar la llave','Check if it is unlocked or use the key','Correcto: ahorra tiempo y daño.','Correct: it saves time and damage.']]),
   Q('Puertas y cerraduras','¿Qué técnica se usa para forzar puertas abatibles?','Which technique is used to force swinging doors?',1,[
    ['Solo empujar con el hombro','Only shoulder pushing','No es una técnica de herramienta.','It is not a tool technique.'],
    ['Golpe y palanca con Halligan y hacha','Strike and pry with Halligan and axe','Correcto: las "irons" combinan palanca y golpe.','Correct: the "irons" combine prying and striking.'],
    ['Solo cortar la puerta en cuadros','Only cutting the door into squares','Es mucho más lento.','It is much slower.'],
    ['Rociarla con agua hasta que ceda','Spraying it with water until it yields','No abre la cerradura.','It does not open the lock.']]),
   Q('Puertas y cerraduras','¿Qué tipo de herramienta puede cortar algunos grilletes de candado?','What tool can cut some padlock shackles?',0,[
    ['Un cortapernos','Bolt cutters','Correcto: no cortan cadenas ni grilletes de alta seguridad.','Correct: they do not cut high-security chains or shackles.'],
    ['Una pértiga','A pike pole','Es de empujar o halar.','It is a pushing or pulling tool.'],
    ['Un hacha de cabeza plana','A flat-head axe','Es de corte, pero no corta grilletes.','It is a cutting tool but does not cut shackles.'],
    ['Un extintor','An extinguisher','No es una herramienta de entrada.','It is not an entry tool.']]),
   Q('Puertas y cerraduras','Tras forzar una puerta cortafuego, ¿qué debes hacer?','After forcing a fire door, what must you do?',2,[
    ['Dejarla abierta de par en par para ventilar','Leave it wide open to ventilate','Se pierde la compartimentación.','Compartmentation is lost.'],
    ['Quitarla de las bisagras para que no estorbe','Remove it from the hinges so it is not in the way','Elimina la barrera de contención.','It removes the containment barrier.'],
    ['Volver a cerrarla o controlar el flujo de aire','Close it again or control the air flow','Correcto: así no se altera la compartimentación.','Correct: this keeps compartmentation intact.'],
    ['Bloquearla abierta con una cuña de madera','Wedge it open with a wooden wedge','Deja pasar el fuego y el humo.','It lets fire and smoke through.']]),
   Q('Puertas y cerraduras','¿Qué paredes son más fáciles de abrir con hacha o pie?','Which walls are easiest to open with an axe or foot?',1,[
    ['Las exteriores de concreto','Concrete exterior walls','Son más resistentes.','They are tougher.'],
    ['Las interiores de paneles de yeso','Interior drywall walls','Correcto: se hacen con materiales ligeros.','Correct: they are made of light materials.'],
    ['Las paredes cortafuego','Fire walls','Son de las más difíciles.','They are among the hardest.'],
    ['Las exteriores de ladrillo','Brick exterior walls','Son más resistentes.','They are tougher.']]),
   Q('Puertas y cerraduras','¿Qué se hace para forzar una ventana con barrotes?','What is done to force a barred window?',3,[
    ['Se golpea el vidrio sin quitar los barrotes','Strike the glass without removing the bars','Los barrotes siguen bloqueando la entrada.','The bars still block entry.'],
    ['Se pide al ocupante que los quite','Ask the occupant to remove them','No siempre hay alguien que responda.','Someone may not be there to answer.'],
    ['Se rocía con agua a presión','Spray with pressurized water','No abre el acceso.','It does not open access.'],
    ['Se cortan o separan con sierras o separadores hidráulicos','They are cut or spread with saws or hydraulic spreaders','Correcto: después se puede romper el vidrio.','Correct: then the glass can be broken.']]),
   Q('Puertas y cerraduras','¿Cuál es un tipo de cerradura que podrían encontrar los bomberos?','Which is a type of lock firefighters might encounter?',0,[
    ['Cerradura de embutir','Mortise lock','Correcto: junto con cilindro, pestillo, multipunto y electrónicas.','Correct: along with cylinder, latch, multipoint and electronic.'],
    ['Cerradura de vapor','Steam lock','No existe en el texto.','It does not appear in the text.'],
    ['Cerradura de presión de agua','Water-pressure lock','No existe en el texto.','It does not appear in the text.'],
    ['Cerradura de gravedad inversa','Inverse gravity lock','No existe en el texto.','It does not appear in the text.']]),
   Q('Puertas y cerraduras','¿Qué herramienta hidráulica de entrada se menciona para empujar una puerta?','What hydraulic entry tool is mentioned for pushing a door?',2,[
    ['La Halligan','The Halligan','Es de palanca manual.','It is a manual prying tool.'],
    ['El hacha de pico','The pick-head axe','Es de corte.','It is a cutting tool.'],
    ['La herramienta Rabbit','The Rabbit tool','Correcto: empuja el marco con fuerza hidráulica.','Correct: it pushes the frame with hydraulic force.'],
    ['La pata de cabra','The crowbar','Es de palanca manual.','It is a manual prying tool.']])]}],
check:[
 Q('Herramientas','¿Qué herramienta de entrada forzada se clasifica como de golpe?','Which forcible entry tool is classed as a striking tool?',1,[
  ['La pértiga','The pike pole','Es de empujar o halar.','It is a pushing or pulling tool.'],
  ['El marro o mazo','The maul or sledge','Correcto: se usa para golpear.','Correct: it is used to strike.'],
  ['El cortapernos','The bolt cutters','Es de corte.','It is a cutting tool.'],
  ['La Halligan solamente','The Halligan only','Es de palanca, aunque puede usarse para golpear.','It is a prying tool, though it can be used to strike.']]),
 Q('Puertas y cerraduras','¿Qué puertas ayudan a contener el fuego y deben tratarse con precaución?','Which doors help contain fire and must be handled with care?',0,[
  ['Las puertas cortafuego','Fire doors','Correcto: si se fuerzan, se vuelven a cerrar.','Correct: if forced, they are closed again.'],
  ['Las puertas de vidrio','Glass doors','No son las que contienen el fuego.','They are not the fire-containing ones.'],
  ['Las puertas corredizas de patio','Sliding patio doors','No son las que contienen el fuego.','They are not the fire-containing ones.'],
  ['Las puertas de madera ligera','Light wood doors','No son las que contienen el fuego.','They are not the fire-containing ones.']]),
 Q('Puertas y cerraduras','¿Qué paredes son más resistentes y requieren más tiempo y herramientas pesadas?','Which walls are tougher and need more time and heavy tools?',3,[
  ['Las interiores de paneles de yeso ligeros','Light interior drywall walls','Son ligeras y fáciles de abrir.','They are light and easy to open.'],
  ['Las divisiones ligeras de madera delgada','Light thin-wood partitions','Son ligeras.','They are light.'],
  ['Las paredes huecas de cartón yeso y metal','Hollow walls of gypsum board and metal studs','Son ligeras.','They are light.'],
  ['Las exteriores de mampostería o concreto','Masonry or concrete exterior walls','Correcto: afectan la estructura al abrirlas.','Correct: they affect the structure when breached.']])]},
{id:'u10',name:L('Búsqueda y rescate','Search and rescue'),lessons:[
 {id:'a',name:L('Búsqueda y extracción','Search and removal'),
  cards:[
   L('La búsqueda primaria es rápida y superficial para hallar víctimas urgentes. La secundaria es detallada y completa, tras el control parcial del incendio. La búsqueda en áreas grandes cubre espacios abiertos; la orientada va a lugares con alta probabilidad de víctimas.','The primary search is quick and superficial to find urgent victims. The secondary is detailed and thorough, after partial fire control. A large-area search covers open spaces; a targeted search goes to places with a high chance of victims.'),
   L('VEIS: Ventilar, Entrar, Aislar y Buscar, usada al entrar por una ventana a dormitorios. Las cámaras termográficas (TIC) ayudan a hallar víctimas por calor corporal. Se marcan las habitaciones ya buscadas con marcas estandarizadas.','VEIS: Ventilate, Enter, Isolate and Search, used when entering a bedroom through a window. Thermal imaging cameras (TIC) help find victims by body heat. Rooms already searched are marked with standard marks.'),
   L('Hoja 10-3 (búsqueda primaria): evalúa la estructura y fija un patrón, inicia la contabilización, busca e informa al CI, controla las puertas, marca las habitaciones, retira víctimas, sal al terminar y reporta el fin.','Sheet 10-3 (primary search): assess the structure and set a pattern, start accountability, search and report to the IC, control doors, mark rooms, remove victims, exit when done and report completion.')],
  ex:[
   Q('Búsqueda y rescate','¿Cuál es la diferencia entre la búsqueda primaria y la secundaria?','What is the difference between a primary and a secondary search?',1,[
    ['La primaria es detallada y la secundaria rápida','Primary is thorough and secondary is quick','Es al revés.','It is the other way around.'],
    ['La primaria es rápida y la secundaria detallada','Primary is quick and secondary thorough','Correcto: busca primero a las víctimas más urgentes.','Correct: it looks first for the most urgent victims.'],
    ['Ambas son iguales pero en horarios distintos','Both are the same at different times','Son distintas en alcance.','They differ in scope.'],
    ['La secundaria se hace antes de entrar','The secondary is done before entering','Se hace después del control parcial.','It is done after partial control.']]),
   Q('Búsqueda y rescate','¿Qué significa VEIS?','What does VEIS stand for?',0,[
    ['Ventilar, Entrar, Aislar y Buscar','Ventilate, Enter, Isolate and Search','Correcto: se usa al ingresar por ventanas de dormitorios.','Correct: used when entering bedroom windows.'],
    ['Verificar, Evacuar, Informar y Salir','Verify, Evacuate, Inform and Exit','No es el significado.','That is not what it means.'],
    ['Ventilar, Extinguir, Izar y Sellar','Ventilate, Extinguish, Hoist and Seal','No es el significado.','That is not what it means.'],
    ['Vigilar, Entrar, Informar y Seguir','Watch, Enter, Inform and Follow','No es el significado.','That is not what it means.']]),
   Q('Búsqueda y rescate','¿Cómo ayuda una cámara termográfica (TIC) en la búsqueda?','How does a thermal imaging camera (TIC) help in a search?',2,[
    ['Elimina por completo el humo de la habitación','It completely removes smoke from the room','No elimina el humo.','It does not remove smoke.'],
    ['Reemplaza al SCBA durante toda la búsqueda','It replaces the SCBA for the whole search','Nunca reemplaza la protección respiratoria.','It never replaces respiratory protection.'],
    ['Localiza víctimas por su calor corporal','It locates victims by their body heat','Correcto: también identifica fuentes de calor.','Correct: it also identifies heat sources.'],
    ['Apaga pequeños fuegos con su luz térmica','It puts out small fires with its thermal light','Solo detecta calor.','It only detects heat.']]),
   Q('Búsqueda y rescate','¿Qué es una búsqueda orientada?','What is a targeted search?',3,[
    ['La que cubre gimnasios y auditorios','One covering gyms and auditoriums','Eso es la búsqueda en áreas grandes.','That is a large-area search.'],
    ['La que se hace de forma improvisada','One done in an improvised way','Siempre se establece un patrón.','A pattern is always set.'],
    ['La que se hace solo desde afuera','One done only from outside','No es su definición.','That is not its definition.'],
    ['La que va a lugares probables de víctimas','One going to likely victim locations','Correcto: por ejemplo dormitorios.','Correct: bedrooms, for example.']]),
   OR('Búsqueda y rescate','Ordena los pasos de la búsqueda primaria (hoja 10-3).','Put the primary search steps in order (sheet 10-3).',[['Evalúa la estructura y establece un patrón de búsqueda','Assess the structure and set a search pattern'],['Inicia el sistema de contabilización','Start the accountability system'],['Realiza la búsqueda e informa al CI sobre el progreso','Search and report progress to the IC'],['Marca las habitaciones en las que ya se buscó','Mark the rooms already searched'],['Sal de la estructura y reporta la finalización','Exit the structure and report completion']],'Primero planeas y activas la contabilización; al final sales y reportas.','You plan and start accountability first; you exit and report last.'),
   Q('Búsqueda y rescate','¿Para qué sirve marcar las habitaciones ya buscadas?','What is marking searched rooms for?',1,[
    ['Para identificar al equipo que llegó antes','To identify the crew that arrived first','No es su propósito.','That is not its purpose.'],
    ['Para evitar repetir la búsqueda','To avoid repeating the search','Correcto: se usan marcas estandarizadas.','Correct: standard marks are used.'],
    ['Para indicar que hay fuego en esa habitación','To show there is fire in that room','No indica fuego.','It does not show fire.'],
    ['Para marcar la ruta de la línea de agua','To mark the route of the water line','No es su propósito.','That is not its purpose.']]),
   Q('Búsqueda y rescate','Una víctima puede salir por sí misma. ¿Qué haces?','A victim can get out on her own. What do you do?',0,[
    ['Guiarla a la salida, asistirla y seguir con la búsqueda','Guide her to the exit, assist her and keep searching','Correcto: otros pueden necesitar ayuda más urgente.','Correct: others may need more urgent help.'],
    ['Dejarla sola y seguir sin avisar','Leave her alone and go on without reporting','Debes asegurarte de que salga.','You must make sure she exits.'],
    ['Acompañarla fuera y abandonar la búsqueda','Walk her out and abandon the search','Se continúa con otras víctimas.','You continue with other victims.'],
    ['Pedirle que busque a otras víctimas','Ask her to look for other victims','Es peligroso para ella.','It is dangerous for her.']]),
   Q('Búsqueda y rescate','¿Qué métodos se usan para sacar a una víctima de una situación peligrosa?','Which methods are used to remove a victim from danger?',3,[
    ['Solo cargarla con una mano hasta la salida','Only carrying with one hand to the exit','Hay varios métodos.','There are several methods.'],
    ['Solo esperar a la ambulancia en el mismo lugar','Only waiting for the ambulance at the same spot','Se debe sacarla de la zona peligrosa.','She must be removed from the danger zone.'],
    ['Solo empujarla hacia la salida más cercana','Only pushing her toward the nearest exit','No es un método seguro.','It is not a safe method.'],
    ['Arrastrar, cargar al hombro o usar dispositivos','Drag, shoulder carry or use devices','Correcto: también arneses, mantas o sillas.','Correct: also harnesses, blankets or chairs.']])]},
 {id:'b',name:L('Supervivencia y MAYDAY','Survival and MAYDAY'),
  cards:[
   L('Administración del aire: conoce la presión inicial de tu SCBA, monitorea tu consumo y conserva aire suficiente para salir con seguridad. No esperes a la alarma de baja presión para decidir salir.','Air management: know your SCBA starting pressure, monitor consumption and keep enough air to exit safely. Do not wait for the low-air alarm to decide to leave.'),
   L('MAYDAY (hoja 10-7): presiona el botón de emergencia del radio si lo tiene; di MAYDAY tres veces y pausa; da tu LUNARS al CI; activa el PASS; aíslate o escapa; activa la linterna; haz ruido con una herramienta; espera el rescate.','MAYDAY (sheet 10-7): press the radio emergency button if equipped; say MAYDAY three times and pause; give the IC your LUNARS; activate the PASS; isolate or escape; turn on your light; make noise with a tool; wait for rescue.'),
   L('LUNARS: Localización, Unidad, Nombre, Asignación y Aire, Recursos necesarios, Situación. Tras un MAYDAY se confirma, se activa el RIC y se asigna un canal exclusivo. El RIC lleva SCBA extra, cuerdas, luces, herramientas, TIC, equipo médico y radios.','LUNARS: Location, Unit, Name, Assignment and Air, Resources needed, Situation. After a MAYDAY it is acknowledged, the RIC is activated and a dedicated channel is assigned. The RIC carries extra SCBA, ropes, lights, tools, a TIC, medical gear and radios.')],
  ex:[
   Q('Supervivencia','¿Cuáles son los tres principios de la administración del aire?','What are the three principles of air management?',2,[
    ['Respirar poco, quedarse quieto y esperar la alarma','Breathe little, stay still and wait for the alarm','No es lo que dice el texto.','That is not what the text says.'],
    ['Entrar rápido, trabajar fuerte y salir con la alarma','Enter fast, work hard and leave on the alarm','Esperar la alarma pone en riesgo.','Waiting for the alarm is risky.'],
    ['Conocer la presión inicial, monitorear y reservar aire','Know starting pressure, monitor and reserve air','Correcto: así sales con seguridad del IDLH.','Correct: this gets you safely out of the IDLH.'],
    ['Cambiar de cilindro cada diez minutos de trabajo','Change cylinders every ten minutes of work','No es un principio.','It is not a principle.']]),
   OR('Supervivencia','Ordena los primeros pasos de un MAYDAY (hoja 10-7).','Put the first steps of a MAYDAY in order (sheet 10-7).',[['Presiona el botón de emergencia del radio, si lo tiene','Press the radio emergency button, if equipped'],['Di MAYDAY tres veces y haz una pausa','Say MAYDAY three times and pause'],['Da tu LUNARS al CI','Give your LUNARS to the IC'],['Activa el dispositivo PASS','Activate the PASS device'],['Aíslate o escapa si es posible','Isolate or escape if possible']],'Primero pides ayuda por radio, luego das tu información y activas tus alarmas.','First you call for help by radio, then give your information and activate your alarms.'),
   MA('Supervivencia','Une cada letra de LUNARS con su significado.','Match each LUNARS letter with its meaning.',[[['L','L'],['Localización','Location']],[['U','U'],['Unidad','Unit']],[['N','N'],['Nombre','Name']],[['R','R'],['Recursos necesarios','Resources needed']],[['S','S'],['Situación','Situation']]],'La A de LUNARS corresponde a Asignación y Aire.','The A in LUNARS stands for Assignment and Air.'),
   Q('Supervivencia','¿Qué ocurre después de que se transmite un MAYDAY?','What happens after a MAYDAY is transmitted?',1,[
    ['Se suspende toda comunicación por radio en la escena','All radio communication on scene is suspended','Se mantiene la comunicación.','Communication is maintained.'],
    ['Se confirma, se activa el RIC y se asigna canal exclusivo','It is acknowledged, the RIC is activated and a dedicated channel assigned','Correcto: el enfoque cambia al rescate del bombero.','Correct: the focus shifts to rescuing the firefighter.'],
    ['Se retiran todas las unidades de forma inmediata','All units are withdrawn immediately','No es lo indicado.','That is not what is indicated.'],
    ['Se espera a que se apague el fuego antes de actuar','They wait for the fire to go out before acting','El rescate es prioridad.','Rescue is the priority.']]),
   Q('Supervivencia','¿Qué equipo lleva un equipo de intervención rápida (RIC)?','What equipment does a rapid intervention crew (RIC) carry?',0,[
    ['SCBA extra, cuerdas, luces, TIC y equipo médico','Extra SCBA, ropes, lights, TIC and medical gear','Correcto: lo necesario para ubicar y extraer a un bombero.','Correct: what is needed to find and remove a firefighter.'],
    ['Solo mangueras de ataque y herramientas','Only attack hoses and tools','No es suficiente para un rescate.','It is not enough for a rescue.'],
    ['Solo un extintor de polvo y una linterna','Only a dry chemical extinguisher and a flashlight','No es suficiente para un rescate.','It is not enough for a rescue.'],
    ['Solo cuerdas utilitarias y cinta de marcar','Only utility ropes and marking tape','No es suficiente y no son para personas.','It is not enough and they are not for people.']]),
   Q('Supervivencia','¿Qué debe hacer el RIC al encontrar a un bombero caído?','What must the RIC do on finding a downed firefighter?',3,[
    ['Retirarse y esperar nuevas órdenes del CI','Pull back and wait for new orders from the IC','Debe actuar de inmediato.','It must act at once.'],
    ['Moverlo de inmediato sin evaluar condiciones','Move him at once without assessing conditions','Se evalúan condiciones primero.','Conditions are assessed first.'],
    ['Apagar el fuego primero y dejar al bombero','Put out the fire first and leave the firefighter','Su prioridad es el bombero.','The priority is the firefighter.'],
    ['Evaluar, estabilizar, darle aire y extraerlo','Assess, stabilize, give him air and remove him','Correcto: o informar la ubicación exacta para asistencia.','Correct: or report the exact location for assistance.']]),
   Q('Supervivencia','Estás atrapado y consciente. ¿Qué acción ayuda a que te localicen?','You are trapped and conscious. Which action helps others find you?',2,[
    ['Apagar tu linterna para ahorrar batería','Turn off your light to save battery','La luz ayuda a localizarte.','The light helps locate you.'],
    ['Guardar silencio absoluto para ahorrar aire','Stay completely silent to save air','El ruido con una herramienta ayuda.','Noise with a tool helps.'],
    ['Activar la linterna y hacer ruido','Turn on your light and make noise','Correcto: además de activar el PASS.','Correct: besides activating the PASS.'],
    ['Quitarte la máscara para respirar mejor','Take off your mask to breathe better','Te expone al IDLH.','It exposes you to the IDLH.']]),
   Q('Supervivencia','¿Qué debe hacer un bombero para escapar a un refugio seguro?','What should a firefighter do to escape to a safe refuge?',1,[
    ['Avanzar hacia el fuego para buscar otra salida más corta','Move toward the fire to find a shorter way out','Es contrario a la seguridad.','It is contrary to safety.'],
    ['Retroceder por la línea de entrada y comunicar su ubicación','Back out along the entry line and report location','Correcto: puede usar la TIC.','Correct: he can use the TIC.'],
    ['Quedarse quieto sin avisar hasta que lo encuentren','Stay still without reporting until found','Primero se intenta escapar.','Escape is attempted first.'],
    ['Apagar la radio para no hacer ruido al escapar','Turn off the radio to avoid noise while escaping','Debe comunicar su ubicación.','He must report his location.']])]}],
check:[
 Q('Búsqueda y rescate','Se hace primero una búsqueda rápida de víctimas urgentes. ¿Qué tipo es?','A quick search for urgent victims is done first. What type is it?',0,[
  ['Primaria','Primary','Correcto: la secundaria es más detallada.','Correct: the secondary is more thorough.'],
  ['Secundaria','Secondary','Es detallada y se hace después.','It is thorough and done later.'],
  ['Orientada','Targeted','Se define por los lugares, no por la urgencia.','It is defined by places, not urgency.'],
  ['De áreas grandes','Large area','Se define por el tipo de espacio.','It is defined by the type of space.']]),
 Q('Supervivencia','¿Qué significa la A en LUNARS?','What does the A in LUNARS stand for?',2,[
  ['Ayuda','Help','No es el significado.','That is not the meaning.'],
  ['Alarma','Alarm','No es el significado.','That is not the meaning.'],
  ['Asignación y Aire','Assignment and Air','Correcto: informa tu tarea y el aire que te queda.','Correct: it reports your task and remaining air.'],
  ['Atrapado','Trapped','No es el significado.','That is not the meaning.']]),
 Q('Supervivencia','¿Cuántas veces se dice MAYDAY al iniciar la transmisión?','How many times is MAYDAY said when starting the transmission?',1,[
  ['Una vez','Once','Se dice tres veces.','It is said three times.'],
  ['Tres veces, con una pausa','Three times, with a pause','Correcto: se repite las veces necesarias.','Correct: repeated as many times as needed.'],
  ['Cinco veces seguidas','Five times in a row','Se dice tres veces.','It is said three times.'],
  ['Dos veces','Twice','Se dice tres veces.','It is said three times.']])]},
{id:'u11',name:L('Ventilación táctica','Tactical ventilation'),lessons:[
 {id:'a',name:L('Principios y ventilación horizontal','Principles and horizontal ventilation'),
  cards:[
   L('La ventilación táctica es la eliminación planificada, sistemática y coordinada de aire caliente, humo, gases y otros contaminantes de una estructura. También se usa tras el incendio para evacuar el humo.','Tactical ventilation is the planned, systematic and coordinated removal of hot air, smoke, gases and other airborne contaminants from a structure. It is also used after the fire to clear smoke.'),
   L('Controlar la ruta de flujo es tan importante como crear aberturas. Cubrir o cerrar aberturas reduce el aire que entra y retarda el crecimiento del fuego. Abrir sin coordinación puede llevar el fuego al flashover.','Controlling the flow path is as important as creating openings. Covering or closing openings reduces incoming air and slows fire growth. Opening without coordination can drive the fire toward flashover.'),
   L('La ventilación horizontal puede ser natural (abrir puertas y ventanas), mecánica (ventiladores y eyectores) o hidráulica (chorros de agua). La ventilación asistida por el viento abre primero las aberturas del lado a favor del viento (baja presión).','Horizontal ventilation can be natural (opening doors and windows), mechanical (fans and ejectors) or hydraulic (water streams). Wind-assisted ventilation opens the downwind (low-pressure) side first.')],
  ex:[
   Q('Ventilación','¿Qué es la ventilación táctica?','What is tactical ventilation?',1,[
    ['Abrir todas las ventanas y puertas lo antes posible','Open every window and door as soon as possible','Debe ser planificada y coordinada.','It must be planned and coordinated.'],
    ['La eliminación planificada y coordinada de humo y gases','The planned, coordinated removal of smoke and gases','Correcto: también sirve tras apagar el fuego.','Correct: it also serves after the fire is out.'],
    ['Solo el uso de ventiladores eléctricos portátiles','Only the use of portable electric fans','Incluye otras variantes.','It includes other variants.'],
    ['Solo romper el techo con hacha y sierra de poder','Only breaking the roof with an axe and power saw','Incluye ventilación horizontal.','It includes horizontal ventilation.']]),
   Q('Ventilación','¿Qué efecto puede tener abrir una puerta o ventana sin coordinación con el ataque?','What effect can opening a door or window without coordination with the attack have?',3,[
    ['Siempre apaga el fuego por falta de oxígeno','It always puts the fire out for lack of oxygen','Puede avivarlo.','It can feed it.'],
    ['No afecta al fuego ni a la ruta de flujo del aire','It does not affect the fire or the air flow path','Cambia el aire disponible.','It changes the available air.'],
    ['Solo reduce el humo, sin riesgo para la tripulación','It only reduces smoke, with no risk to the crew','Puede acelerar el fuego.','It can speed up the fire.'],
    ['Permite que el fuego crezca hacia el flashover','It lets the fire grow toward flashover','Correcto: la ventilación se coordina con el ataque.','Correct: ventilation is coordinated with the attack.']]),
   Q('Ventilación','¿Por qué cubrir o cerrar aberturas puede ayudar?','Why can covering or closing openings help?',0,[
    ['Reduce el aire que entra y frena el fuego','It reduces incoming air and slows the fire','Correcto: ayuda a controlar la ruta de flujo.','Correct: it helps control the flow path.'],
    ['Aumenta el oxígeno disponible para el fuego','It increases the oxygen available to the fire','Lo reduce.','It reduces it.'],
    ['Hace que el humo salga más rápido del lugar','It makes smoke leave the place faster','No es su efecto.','That is not its effect.'],
    ['Facilita el flashover en el compartimento','It makes flashover easier in the compartment','Lo ayuda a evitar.','It helps avoid it.']]),
   Q('Ventilación','En la ventilación asistida por el viento, ¿qué aberturas se abren primero?','In wind-assisted ventilation, which openings are opened first?',2,[
    ['Las del lado contra el viento, de alta presión','Those on the upwind, high-pressure side','Esas se abren después, para que entre aire fresco.','Those open afterward so fresh air can enter.'],
    ['Las del techo y del ático por encima del fuego','Those in the roof and attic above the fire','Es ventilación horizontal.','It is horizontal ventilation.'],
    ['Las del lado a favor del viento, de baja presión','Those on the downwind, low-pressure side','Correcto: son las aberturas de escape.','Correct: they are the exhaust openings.'],
    ['Todas a la vez para ahorrar tiempo y esfuerzo','All at once to save time and effort','Se abren en orden según el CI.','They are opened in order per the IC.']]),
   MA('Ventilación','Une cada tipo de ventilación horizontal con su descripción.','Match each horizontal ventilation type with its description.',[[['Natural','Natural'],['Abrir puertas y ventanas','Opening doors and windows']],[['Mecánica','Mechanical'],['Ventiladores y eyectores','Fans and ejectors']],[['Hidráulica','Hydraulic'],['Chorros de agua para ventilar','Water streams to ventilate']]],'Las tres son variantes de ventilación horizontal.','All three are variants of horizontal ventilation.'),
   Q('Ventilación','¿Qué ventaja tiene la ventilación natural?','What advantage does natural ventilation have?',1,[
    ['Requiere muchos ventiladores y personal extra','It needs many fans and extra personnel','No requiere equipo adicional.','It requires no extra equipment.'],
    ['No necesita equipo ni personal adicional','It needs no extra equipment or personnel','Correcto: aprovecha el flujo de aire natural.','Correct: it uses natural air flow.'],
    ['Funciona siempre igual con cualquier viento','It works the same in any wind','Depende de las condiciones atmosféricas.','It depends on weather conditions.'],
    ['Evita cualquier flashover sin más acciones','It prevents any flashover with no further action','No garantiza eso.','It does not guarantee that.']]),
   Q('Ventilación','¿Qué debe comunicarse al CI durante la ventilación táctica?','What must be communicated to the IC during tactical ventilation?',3,[
    ['Solo la hora de llegada y el nombre del oficial','Only the arrival time and the officer’s name','Hay más información crítica.','There is more critical information.'],
    ['Solo el número de herramientas usadas por turno','Only the number of tools used per shift','Hay más información crítica.','There is more critical information.'],
    ['Solo el color del humo y el olor que desprende','Only the smoke color and the smell it gives off','Hay más información crítica.','There is more critical information.'],
    ['Ubicación del fuego y cambios en su comportamiento','Fire location and changes in its behavior','Correcto: también el tipo de construcción y su integridad.','Correct: also construction type and its integrity.']]),
   Q('Ventilación','¿Qué herramienta sirve para hacer agujeros en el entablado del techo?','Which tool makes holes through roof decking?',0,[
    ['Sierras con fuente de poder, motosierras y hachas','Power saws, chain saws and axes','Correcto: también hachas para romper ventanas.','Correct: axes also break windows.'],
    ['Solo mangueras de ataque y líneas de succión','Only attack hoses and suction lines','No cortan el techo.','They do not cut roofs.'],
    ['Solo extintores portátiles de polvo y de agua','Only portable dry chemical and water extinguishers','No cortan el techo.','They do not cut roofs.'],
    ['Solo escaleras de extensión, de techo y sencillas','Only extension, roof and straight ladders','No cortan el techo.','They do not cut roofs.']])]},
 {id:'b',name:L('Ventilación mecánica, hidráulica y vertical','Mechanical, hydraulic and vertical ventilation'),
  cards:[
   L('Presión negativa (VPN): el tipo más antiguo de ventilación mecánica; el ventilador extrae humo y atrae aire fresco. Presión positiva (VPP): el ventilador sube la presión interior para empujar el humo hacia escapes; cuanto antes empiece, más eficaz.','Negative pressure (NPV): the oldest type of mechanical ventilation; the fan extracts smoke and draws fresh air in. Positive pressure (PPV): the fan raises interior pressure to push smoke toward exits; the sooner it starts, the more effective it is.'),
   L('Ventilación hidráulica: una boquilla nebulizadora con patrón amplio cubre la abertura de escape y arrastra humo y gases. Sirve tras controlar el fuego o cuando no hay otros ventiladores, pero puede aumentar el daño por agua y agotar el suministro.','Hydraulic ventilation: a fog nozzle with a wide pattern covers the exhaust opening and entrains smoke and gases. It is used after fire control or when other fans are unavailable, but can increase water damage and drain the water supply.'),
   L('Ventilación vertical: se abren aberturas en el techo o se usan escotillas y tragaluces para canalizar humo y gases hacia arriba; necesita una abertura de entrada al nivel del fuego o más abajo. Riesgos: trabajar en altura, sobre el fuego y en techos debilitados.','Vertical ventilation: openings are made in the roof, or hatches and skylights are used, to channel smoke and gases upward; it needs an inlet opening at or below the fire level. Risks: working at height, above the fire and on weakened roofs.')],
  ex:[
   Q('Ventilación','¿Qué tipo de ventilación mecánica es el más antiguo?','Which type of mechanical ventilation is the oldest?',0,[
    ['La de presión negativa','Negative pressure','Correcto: extrae el humo de la estructura.','Correct: it extracts smoke from the structure.'],
    ['La de presión positiva','Positive pressure','Es más reciente.','It is more recent.'],
    ['La hidráulica','Hydraulic','Es una variante distinta.','It is a different variant.'],
    ['La asistida por el viento','Wind-assisted','Es una variante natural.','It is a natural variant.']]),
   Q('Ventilación','En la ventilación de presión positiva (VPP), ¿cuándo es más eficaz empezar?','In positive pressure ventilation (PPV), when is it most effective to start?',2,[
    ['Horas después del incendio','Hours after the fire','Pierde eficacia al retrasarse.','It loses effectiveness with delay.'],
    ['Solo cuando todos salieron','Only when everyone has left','Se ordena según el plan del CI.','It is ordered per the IC’s plan.'],
    ['Lo antes posible tras la extinción','As soon as possible after extinguishment','Correcto: baja temperaturas y gases tóxicos y mejora la visibilidad.','Correct: it lowers temperatures and toxic gases and improves visibility.'],
    ['Antes de llegar los bomberos','Before firefighters arrive','No es una opción.','That is not an option.']]),
   Q('Ventilación','¿Cómo se realiza la ventilación hidráulica?','How is hydraulic ventilation done?',3,[
    ['Con chorro sólido dirigido al techo del cuarto','With a solid stream aimed at the room’s ceiling','Se usa un chorro nebulizador.','A fog nozzle pattern is used.'],
    ['Con un extintor de CO₂ dirigido al humo denso','With a CO₂ extinguisher aimed at dense smoke','No es el método.','That is not the method.'],
    ['Cerrando todas las aberturas y las ventanas','Closing every opening and the windows','Se necesita una abertura de escape.','An exhaust opening is needed.'],
    ['Con boquilla nebulizadora en patrón amplio','With a fog nozzle in a wide pattern','Correcto: arrastra humo y gases.','Correct: it entrains smoke and gases.']]),
   Q('Ventilación','¿Cuál es una desventaja de la ventilación hidráulica?','What is a drawback of hydraulic ventilation?',1,[
    ['Es muy ruidosa','It is very noisy','No es la desventaja indicada.','That is not the stated drawback.'],
    ['Puede aumentar el daño por agua','It can increase water damage','Correcto: es más problemático con suministros móviles.','Correct: it is worse with mobile water supplies.'],
    ['No puede usarse tras el incendio','It cannot be used after the fire','Sí se usa después de controlar el fuego.','It is used after the fire is controlled.'],
    ['Requiere ventiladores','It requires fans','Se usa cuando no hay otros ventiladores.','It is used when other fans are unavailable.']]),
   Q('Ventilación','¿Qué implica la ventilación vertical?','What does vertical ventilation involve?',2,[
    ['Abrir solo puertas y ventanas del primer piso','Opening only first-floor doors and windows','Eso es horizontal.','That is horizontal.'],
    ['Usar solo ventiladores portátiles','Using only portable fans','Eso es mecánica.','That is mechanical.'],
    ['Crear o usar aberturas en el techo','Making or using openings in the roof','Correcto: escotillas y tragaluces también sirven.','Correct: hatches and skylights also work.'],
    ['Rociar agua en la fachada del edificio','Spraying water on the building facade','No es ventilación vertical.','That is not vertical ventilation.']]),
   Q('Ventilación','¿Qué se necesita para que la ventilación vertical sea efectiva?','What is needed for vertical ventilation to be effective?',0,[
    ['Una abertura de entrada al nivel del fuego','An inlet opening at the fire level','Correcto: da una ruta de flujo al aire fresco.','Correct: it gives fresh air a flow path.'],
    ['Cerrar todas las puertas y ventanas del primer piso','Close all first-floor doors and windows','Se necesita una entrada de aire.','An air inlet is needed.'],
    ['Que no haya viento ni nada de aire en la zona','No wind or any air in the area','No es un requisito.','That is not a requirement.'],
    ['Una abertura solo en el sótano o en el garaje','An opening only in the basement or garage','Debe estar al nivel del fuego o por debajo.','It must be at or below the fire.']]),
   Q('Ventilación','¿Qué riesgo aumenta con la ventilación vertical?','Which risk increases with vertical ventilation?',3,[
    ['Trabajar bajo tierra en espacios cerrados','Working underground in closed spaces','No es el riesgo descrito.','It is not the described risk.'],
    ['Quedarse sin agua en la línea de ataque rápido','Running out of water on the quick attack line','No es el riesgo descrito.','It is not the described risk.'],
    ['Perder la radio en una zona sin cobertura','Losing the radio in a no-coverage zone','No es el riesgo descrito.','It is not the described risk.'],
    ['Trabajar en altura y en techos debilitados','Working at height and on weakened roofs','Correcto: la edad o el fuego pueden debilitar el techo.','Correct: age or fire can weaken the roof.']]),
   Q('Ventilación','¿Qué hace un ventilador en el ataque con presión positiva?','What does a fan do in a positive pressure attack?',1,[
    ['Extrae el aire de la estructura por la abertura','Extracts air from the structure through the opening','Eso es presión negativa.','That is negative pressure.'],
    ['Sube la presión interior y empuja el humo afuera','Raises interior pressure and pushes smoke out','Correcto: el humo se mueve hacia las aberturas de escape.','Correct: smoke moves toward exhaust openings.'],
    ['Enfría el fuego con agua pulverizada desde dentro','Cools the fire with water spray from inside','Un ventilador no aplica agua.','A fan does not apply water.'],
    ['Apaga el fuego por sofocación de la llama piloto','Smothers the fire by snuffing the pilot flame','No es su función.','That is not its function.']])]}],
check:[
 Q('Ventilación','¿Qué tipo de ventilación utiliza ventiladores y eyectores?','Which ventilation type uses fans and ejectors?',2,[
  ['Natural','Natural','Usa solo aberturas.','It uses openings only.'],
  ['Hidráulica','Hydraulic','Usa chorros de agua.','It uses water streams.'],
  ['Mecánica','Mechanical','Correcto: crea diferencias de presión.','Correct: it creates pressure differences.'],
  ['Vertical','Vertical','Se define por el techo.','It is defined by the roof.']]),
 Q('Ventilación','Antes de abrir una abertura grande, ¿qué se debe asegurar?','Before opening a large opening, what must be ensured?',0,[
  ['Que se coordine con el ataque y con el CI','That it is coordinated with the attack and the IC','Correcto: así se evita avivar el fuego.','Correct: this avoids feeding the fire.'],
  ['Que no haya nadie observando','That no one is watching','No es un criterio.','That is not a criterion.'],
  ['Que sea de noche','That it is night','No es un criterio.','That is not a criterion.'],
  ['Que se rompan todas las ventanas','That all windows are broken','Romper ventanas sin necesidad es riesgoso.','Breaking windows needlessly is risky.']]),
 Q('Ventilación','¿Cuándo se usa también la ventilación táctica?','When else is tactical ventilation used?',1,[
  ['Solo antes de que llegue el fuego al techo','Only before the fire reaches the roof','También se usa después.','It is also used afterward.'],
  ['Durante la revisión posterior al incendio','During overhaul after the fire','Correcto: para evacuar humo ya extinguido el fuego.','Correct: to clear smoke after the fire is out.'],
  ['Nunca en estructuras comerciales o grandes','Never in commercial or large structures','También se usa allí.','It is also used there.'],
  ['Solo en incendios forestales o de pastizales','Only in wildland or grass fires','Es para estructuras.','It is for structures.']])]}
);
XP('u9',[
 Q('Herramientas','¿Qué herramientas combinan palanca y golpe en una puerta?','Which tools combine prying and striking at a door?',0,[
  ['La Halligan y el hacha de cabeza plana','The Halligan and the flat-head axe','Correcto: forman las "irons".','Correct: they form the "irons".'],
  ['La pértiga de techo y la manguera de ataque','The roof pike pole and the attack hose','No sirven para forzar una puerta.','They do not force a door.'],
  ['El cortapernos y el extintor de polvo seco','The bolt cutters and the dry chemical extinguisher','No forman esa combinación.','They do not form that combination.'],
  ['La escalera de extensión y la cuerda de vida','The extension ladder and the life safety rope','No son herramientas de entrada.','They are not entry tools.']]),
 Q('Herramientas','¿Qué hacha tiene una cabeza de 6 u 8 libras con un pico?','Which axe has a 6 or 8 lb head with a pick?',1,[
  ['La de cabeza plana','The flat-head axe','Su cabeza tiene una superficie plana.','Its head has a flat face.'],
  ['La de cabeza de pico','The pick-head axe','Correcto: es muy efectiva para cortar.','Correct: it is very effective for cutting.'],
  ['El marro','The maul','No es un hacha.','It is not an axe.'],
  ['La pata de cabra','The crowbar','No es un hacha.','It is not an axe.']]),
 Q('Puertas y cerraduras','¿Qué puede impedir el uso de cortapernos?','What can prevent the use of bolt cutters?',2,[
  ['Que el candado sea de madera o de plástico','That the padlock is wood or plastic','No es un caso real.','That is not a real case.'],
  ['Que haya mucha luz en el lugar de trabajo','Bright light at the work area','No influye.','It makes no difference.'],
  ['Cadenas y grilletes de alta seguridad','High-security chains and shackles','Correcto: rompen las cuchillas.','Correct: they break the blades.'],
  ['Que la puerta sea nueva y de madera maciza','That the door is new and solid wood','No influye.','It makes no difference.']]),
 Q('Puertas y cerraduras','¿Qué factores hay que observar en una puerta antes de forzarla?','What must you observe about a door before forcing it?',3,[
  ['Solo su color y el acabado de la madera exterior','Only its color and the exterior wood finish','Hay más factores.','There are more factors.'],
  ['Solo su altura, su ancho y el grosor de la hoja','Only its height, width and leaf thickness','Hay más factores.','There are more factors.'],
  ['Solo su antigüedad y el año en que se instaló','Only its age and the year it was installed','Hay más factores.','There are more factors.'],
  ['Construcción, sentido de apertura y tipo de cerradura','Construction, swing direction and lock type','Correcto: cambia la técnica a usar.','Correct: it changes the technique to use.']]),
 Q('Puertas y cerraduras','¿Cómo cambian las paredes exteriores e interiores el esfuerzo requerido?','How do exterior and interior walls change the effort required?',1,[
  ['Son igual de difíciles','They are equally hard','Las exteriores son más resistentes.','Exterior ones are tougher.'],
  ['Las exteriores requieren más tiempo y herramientas pesadas','Exterior ones need more time and heavy tools','Correcto: las interiores son ligeras.','Correct: interior ones are light.'],
  ['Las interiores requieren herramientas pesadas','Interior ones need heavy tools','Son ligeras.','They are light.'],
  ['Ninguna se puede abrir','Neither can be breached','Ambas se pueden abrir con la técnica correcta.','Both can be breached with the right technique.']]),
 Q('Herramientas','¿Qué hace un bombero para protegerse al forzar una entrada?','What does a firefighter do to stay protected when forcing entry?',0,[
  ['Usar EPP completo con SCBA y trabajar en equipo','Wear full PPE with SCBA and work as a team','Correcto: con buena postura y atención a peligros.','Correct: with good posture and awareness of hazards.'],
  ['Trabajar solo para ir más rápido','Work alone to go faster','Se trabaja en equipo.','You work as a team.'],
  ['Quitarse los guantes para tener tacto','Remove gloves for feel','Se usa EPP completo.','Full PPE is worn.'],
  ['Quitarse el casco para ver mejor','Remove the helmet to see better','Se usa EPP completo.','Full PPE is worn.']]),
 Q('Herramientas','¿Cómo se transporta una pértiga?','How is a pike pole carried?',2,[
  ['Horizontal sobre el hombro, con la punta atrás','Horizontal on the shoulder, with the tip behind','Puede golpear a otros.','It can strike others.'],
  ['Arrastrándola por el suelo hasta el lugar','Dragging it along the ground to the place','No es la forma indicada.','That is not the stated way.'],
  ['De forma vertical, sin obstruir la visión','Upright, without blocking vision','Correcto: así se controla mejor.','Correct: it is easier to control.'],
  ['Con la cabeza hacia atrás y apuntando abajo','Head to the rear and pointing down','No es la forma indicada.','That is not the stated way.']]),
 Q('Puertas y cerraduras','¿Qué ventanas pueden requerir herramientas especiales o pértigas?','Which windows may need special tools or poles?',3,[
  ['Ninguna','None','Algunas lo requieren.','Some do.'],
  ['Las de vidrio fijo únicamente','Fixed glass only','Hay otros tipos.','There are other types.'],
  ['Las ventanas de la planta baja únicamente','Ground-floor windows only','No depende del piso.','It does not depend on the floor.'],
  ['Las corredizas','Sliding windows','Correcto: se abren con pértigas o herramientas especiales.','Correct: they are opened with poles or special tools.']]),
 Q('Puertas y cerraduras','¿Qué herramienta corta rápidamente pasadores, cables y algunos grilletes?','Which tool quickly cuts pins, cables and some shackles?',1,[
  ['La pértiga','The pike pole','No corta.','It does not cut.'],
  ['El cortapernos','The bolt cutters','Correcto: no sirve con cadenas de alta seguridad.','Correct: it does not work on high-security chains.'],
  ['El marro','The maul','Golpea, no corta.','It strikes, not cuts.'],
  ['La Halligan','The Halligan','Hace palanca, no corta.','It pries, not cuts.']]),
 Q('Puertas y cerraduras','¿Por qué las paredes exteriores afectan la estructura al abrirlas?','Why do exterior walls affect the structure when breached?',0,[
  ['Pueden ser de carga o resistentes','They can be bearing or heavy-duty walls','Correcto: las interiores afectan la compartimentación.','Correct: interior ones affect compartmentation.'],
  ['Son siempre de cartón y yeso ligero','They are always cardboard and light plaster','Son resistentes.','They are tough.'],
  ['Son siempre decorativas y sin función','They are always decorative and without function','No tiene sentido.','That makes no sense.'],
  ['Nunca soportan el peso del edificio','They never carry the building’s weight','Suelen soportar la estructura.','They often support the structure.']]),
 Q('Herramientas','¿Qué herramientas se consideran las cinco más utilizadas para entrada forzada?','Which tools are considered the five most used for forcible entry?',3,[
  ['Manguera, escalera, cuerda, radio y linterna','Hose, ladder, rope, radio and flashlight','No son herramientas de entrada forzada.','They are not forcible entry tools.'],
  ['Extintor, casco, guantes, botas y SCBA','Extinguisher, helmet, gloves, boots and SCBA','Son equipo, no herramientas de entrada.','They are equipment, not entry tools.'],
  ['Marro, taladro, llave inglesa, pinzas y martillo','Maul, drill, wrench, pliers and hammer','No son las del texto.','They are not the text’s tools.'],
  ['Hacha plana, Halligan, sierra, palanca y pértiga','Flat axe, Halligan, saw, pry bar and pike pole','Correcto: son las más utilizadas.','Correct: they are the most used.']])]);
XP('u10',[
 Q('Búsqueda y rescate','¿Qué es la búsqueda en áreas grandes?','What is a large-area search?',1,[
  ['La que va solo a los dormitorios de la casa','One going only to the bedrooms of the house','Eso es la orientada.','That is targeted.'],
  ['La que cubre zonas abiertas como gimnasios','One covering open areas such as gyms','Correcto: se organiza con patrones.','Correct: it is organized with patterns.'],
  ['La que se hace desde un helicóptero de rescate','One done from a rescue helicopter','No es su definición.','That is not its definition.'],
  ['La que se hace sin entrar a la estructura','One done without entering the structure','No es su definición.','That is not its definition.']]),
 Q('Búsqueda y rescate','¿Para qué sirve el monitoreo del aire?','What is air monitoring for?',0,[
  ['Detectar gases tóxicos o deficiencia de oxígeno','To detect toxic gases or oxygen deficiency','Correcto: define el EPP y la protección respiratoria.','Correct: it determines PPE and respiratory protection.'],
  ['Medir la temperatura de las mangueras','To measure hose temperature','No es su propósito.','That is not its purpose.'],
  ['Contar las víctimas','To count victims','No es su propósito.','That is not its purpose.'],
  ['Marcar rutas de escape','To mark escape routes','No es su propósito.','That is not its purpose.']]),
 Q('Búsqueda y rescate','¿Cuántos bomberos deben entrar juntos en una operación de búsqueda?','How many firefighters should enter together in a search operation?',2,[
  ['Uno solo','One alone','Se entra en parejas.','They enter in pairs.'],
  ['Ninguno, se busca desde afuera','None, searching from outside','Se entra en parejas.','They enter in pairs.'],
  ['En parejas, con comunicación constante','In pairs, with constant communication','Correcto: también se controla el tiempo de entrada.','Correct: entry time is also tracked.'],
  ['Tantos como quieran','As many as they want','Se entra en parejas.','They enter in pairs.']]),
 Q('Supervivencia','¿Por qué no se debe esperar a la alarma de baja presión para salir?','Why should you not wait for the low-air alarm before leaving?',3,[
  ['Porque no suena nunca','Because it never sounds','Sí suena, pero tarde.','It does sound, but late.'],
  ['Porque el aire se acaba antes de la alarma','Because air runs out before the alarm','La alarma suena antes de agotarse.','The alarm sounds before it runs out.'],
  ['Porque es un sonido débil','Because it is a weak sound','No es el motivo.','That is not the reason.'],
  ['Porque el aire restante puede no bastar para salir','Because the remaining air may not be enough to exit','Correcto: se regula el consumo antes de la alarma.','Correct: consumption is managed before the alarm.']]),
 Q('Supervivencia','¿Qué situaciones pueden requerir un MAYDAY?','Which situations may require a MAYDAY?',1,[
  ['Solo si se acaba el turno y hay cansancio','Only if the shift ends and you are tired','No es una situación de MAYDAY.','It is not a MAYDAY situation.'],
  ['Estar atrapado, perdido, sin aire o herido','Being trapped, lost, out of air or injured','Correcto: es una lista no limitada.','Correct: it is a non-exhaustive list.'],
  ['Cuando se rompe una luz o una herramienta','When a light or a tool breaks','No es una situación de MAYDAY.','It is not a MAYDAY situation.'],
  ['Cuando falta una herramienta de la unidad','When a tool of the unit is missing','No es una situación de MAYDAY.','It is not a MAYDAY situation.']]),
 Q('Búsqueda y rescate','¿Qué se hace con las puertas mientras se busca?','What is done with doors during a search?',0,[
  ['Se controlan','They are controlled','Correcto: es el paso 4 de la hoja 10-3.','Correct: it is step 4 of sheet 10-3.'],
  ['Se dejan abiertas siempre','They are always left open','Hay que controlarlas.','They must be controlled.'],
  ['Se rompen todas','They are all broken','No es lo indicado.','That is not what is indicated.'],
  ['Se ignoran','They are ignored','Se controlan mientras se busca.','They are controlled while searching.']]),
 Q('Búsqueda y rescate','¿Qué se informa al CI al finalizar la búsqueda primaria?','What is reported to the IC when the primary search ends?',2,[
  ['Que se perdió una herramienta','That a tool was lost','No es el reporte indicado.','That is not the stated report.'],
  ['El número de ventanas','The number of windows','No es el reporte indicado.','That is not the stated report.'],
  ['La finalización de la búsqueda primaria','Completion of the primary search','Correcto: es el último paso de la hoja.','Correct: it is the last step of the sheet.'],
  ['La hora de salida del último camión','Departure time of the last truck','No es el reporte indicado.','That is not the stated report.']]),
 Q('Supervivencia','¿Qué ayuda a un bombero a sobrevivir en un entorno IDLH?','What helps a firefighter survive in an IDLH environment?',3,[
  ['Gritar sin parar hasta que lo encuentren','Shout nonstop until found','Gasta aire.','It wastes air.'],
  ['Correr hacia el centro del fuego a buscar salida','Run to the center of the fire to find a way out','Es contrario a la seguridad.','It is contrary to safety.'],
  ['Quitarse el EPP para moverse con más libertad','Remove PPE to move with more freedom','Te expone.','It exposes you.'],
  ['Conservar aire y señalizar su ubicación','Conserve air and signal location','Correcto: también buscar refugio y seguir el entrenamiento.','Correct: also seek refuge and follow training.']]),
 Q('Búsqueda y rescate','¿Qué debe hacer el RIC al activarse un MAYDAY?','What does the RIC do when a MAYDAY is activated?',1,[
  ['Seguir con la extinción como si nada hubiera pasado','Carry on extinguishing as if nothing had happened','Se cambia el enfoque al rescate.','Focus shifts to rescue.'],
  ['Preparar la intervención para rescatar al bombero','Prepare the intervention to rescue the firefighter','Correcto: el canal asignado es exclusivo.','Correct: the assigned channel is dedicated.'],
  ['Retirarse de la escena y esperar instrucciones','Leave the scene and wait for instructions','Debe actuar.','It must act.'],
  ['Pedir permiso al público presente para entrar','Ask the public present for permission to enter','No es un paso.','That is not a step.']]),
 Q('Búsqueda y rescate','¿Qué equipo usan los bomberos en operaciones de búsqueda y rescate?','What equipment do firefighters use in search and rescue?',0,[
  ['Linternas, TIC, cuerdas de búsqueda y radios','Lights, TIC, search ropes and radios','Correcto: más SCBA y dispositivos de marcado.','Correct: plus SCBA and marking devices.'],
  ['Solo escaleras portátiles y ganchos de techo','Only ground ladders and roof hooks','Se usa mucho más equipo.','Much more equipment is used.'],
  ['Solo cámaras fotográficas y luces de estudio','Only photo cameras and studio lights','No es equipo de búsqueda.','It is not search equipment.'],
  ['Solo extintores portátiles y mantas ignífugas','Only portable extinguishers and fire blankets','No es el equipo principal.','It is not the main equipment.']]),
 Q('Búsqueda y rescate','¿Qué peligros esperar durante operaciones en interiores?','What hazards should be expected during interior operations?',3,[
  ['Solo calor y humo visible cerca de la entrada','Only heat and visible smoke near the entrance','Hay más peligros.','There are more hazards.'],
  ['Solo ruido de alarmas, radios y sirenas del lugar','Only noise from alarms, radios and sirens at the site','Hay más peligros.','There are more hazards.'],
  ['Solo agua en el piso y en las escaleras del lugar','Only water on the floor and the stairs of the site','Hay más peligros.','There are more hazards.'],
  ['Colapso, flashover, backdraft y gases tóxicos','Collapse, flashover, backdraft and toxic gases','Correcto: se debe estar preparado para todos.','Correct: you must be prepared for all of them.']])]);
XP('u11',[
 Q('Ventilación','¿Qué se logra al controlar la ruta de flujo?','What is achieved by controlling the flow path?',1,[
  ['Se apaga el fuego solo al reducir el humo visible','The fire goes out by itself once visible smoke is reduced','No es su efecto.','That is not its effect.'],
  ['Se dirige el calor y el humo lejos de los ocupantes','Heat and smoke are directed away from occupants','Correcto: también mejora la seguridad de la entrada.','Correct: it also improves entry safety.'],
  ['Se elimina el humo sin hacer nada en la entrada','Smoke is removed with no action at the entrance','Requiere acciones coordinadas.','It requires coordinated actions.'],
  ['Se cierra la puerta principal siempre y para todos','The front door is always closed for everyone','Depende de la situación.','It depends on the situation.']]),
 Q('Ventilación','¿Qué ventaja da la ventilación táctica a los bomberos?','What advantage does tactical ventilation give firefighters?',0,[
  ['Mejora la visibilidad y reduce calor y gases','It improves visibility and reduces heat and gases','Correcto: ayuda a controlar el incendio.','Correct: it helps control the fire.'],
  ['Elimina la necesidad de SCBA dentro del lugar','It removes the need for SCBA inside the place','Nunca elimina ese requisito.','It never removes that requirement.'],
  ['Hace innecesario el ataque con las mangueras','It makes the hose attack unnecessary','Se coordina con el ataque.','It is coordinated with the attack.'],
  ['Evita todo daño por agua y por humo en la casa','It avoids all water and smoke damage in the house','No lo evita.','It does not avoid it.']]),
 Q('Ventilación','¿Qué lado de la estructura se abre primero en ventilación asistida por viento?','Which side of the structure is opened first in wind-assisted ventilation?',2,[
  ['El lado contra el viento','The upwind side','Esas aberturas dejan entrar el aire.','Those openings let air in.'],
  ['El lado del techo únicamente','The roof side only','Es ventilación horizontal.','It is horizontal ventilation.'],
  ['El lado a favor del viento','The downwind side','Correcto: es el lado de baja presión.','Correct: it is the low-pressure side.'],
  ['Ninguno','Neither','Se abre en ese orden.','It is opened in that order.']]),
 Q('Ventilación','¿Qué dispositivo bloquea aberturas exteriores para limitar la ventilación o el viento?','Which device blocks exterior openings to limit ventilation or wind?',3,[
  ['El eyector de humo con motor eléctrico','The smoke ejector with an electric motor','Mueve aire, no lo bloquea.','It moves air, it does not block it.'],
  ['El conducto flexible de lona o de vinilo','The canvas or vinyl flexible duct','Controla el flujo de gases.','It controls gas flow.'],
  ['La sierra de poder de cadena o circular','The chain or circular power saw','Crea aberturas.','It makes openings.'],
  ['El dispositivo de control de humo','The smoke control device','Correcto: cortina pesada que cubre aberturas.','Correct: a heavy curtain covering openings.']]),
 Q('Ventilación','¿Qué ocurre si falla la ventilación por entrada de viento fuerte?','What can happen when strong wind overwhelms a ventilation plan?',1,[
  ['El humo desaparece por completo del lugar','Smoke disappears completely from the place','No es lo que ocurre.','That is not what happens.'],
  ['El viento puede invertir la ruta de flujo','Wind can reverse the flow path','Correcto: la puerta principal puede volverse un escape.','Correct: the front door can become an exhaust.'],
  ['El fuego se apaga solo por el viento fuerte','The fire goes out by itself from the strong wind','No es lo que ocurre.','That is not what happens.'],
  ['Mejora la visibilidad siempre en toda la casa','Visibility always improves throughout the house','No es lo que ocurre.','That is not what happens.']]),
 Q('Ventilación','¿Para qué sirven los conductos flexibles en ventilación?','What are flexible ducts used for in ventilation?',0,[
  ['Para controlar el flujo de gases y humo','To control the flow of gases and smoke','Correcto: dirigen el aire hacia donde se necesita.','Correct: they direct air where needed.'],
  ['Para romper ventanas y cristales del techo','To break windows and roof glass','No es su función.','That is not their function.'],
  ['Para cortar el techo y el entablado grueso','To cut the roof and thick decking','No es su función.','That is not their function.'],
  ['Para izar herramientas','To hoist tools','No es su función.','That is not their function.']]),
 Q('Ventilación','¿Qué indica el humo que sale por los aleros o alrededor de las puertas?','What does smoke leaving through eaves or around doors tell you?',2,[
  ['Que no hay incendio activo en la estructura','That there is no active fire in the structure','Indica movimiento de humo.','It indicates smoke movement.'],
  ['Que se puede entrar sin SCBA un rato corto','That you can enter without SCBA for a short while','Nunca.','Never.'],
  ['Dónde se escapa el humo de la estructura','Where smoke is escaping the structure','Correcto: es información que se comunica al CI.','Correct: it is information to communicate to the IC.'],
  ['Que el fuego está apagado por completo ya','That the fire is already completely out','No lo indica.','It does not indicate that.']]),
 Q('Ventilación','¿Qué tipo de ventilación se puede usar si no hay otros ventiladores?','Which ventilation type can be used if other fans are unavailable?',1,[
  ['La vertical con motosierra','Vertical with a chain saw','Es una opción distinta.','That is a different option.'],
  ['La hidráulica con boquilla nebulizadora','Hydraulic with a fog nozzle','Correcto: tras controlar el incendio.','Correct: after the fire is controlled.'],
  ['La natural con las ventanas cerradas','Natural with windows closed','Necesita aberturas.','It needs openings.'],
  ['Ninguna','None','Existe esa opción.','That option exists.']]),
 Q('Ventilación','¿Qué sucede con la presión interior en la VPP respecto al exterior?','What happens to interior pressure in PPV compared with outside?',0,[
  ['Sube por encima de la exterior','It rises above the exterior pressure','Correcto: permite más aberturas de escape.','Correct: it allows more exhaust openings.'],
  ['Baja por debajo de la presión exterior','It drops below the exterior pressure','Eso es presión negativa.','That is negative pressure.'],
  ['Se mantiene igual a la del exterior','It stays equal to the exterior','Se aumenta con el ventilador.','It is raised with the fan.'],
  ['Desaparece por completo del interior','It disappears completely from the inside','No es lo que ocurre.','That is not what happens.']]),
 Q('Ventilación','¿Qué factor reduce la efectividad de la ventilación vertical?','What reduces the effectiveness of vertical ventilation?',3,[
  ['Un ataque bien coordinado con la ventilación','An attack well coordinated with ventilation','Ayuda, no reduce.','It helps; it does not reduce.'],
  ['Una abertura de entrada baja bien ubicada','A well-placed low inlet opening','Es lo que se necesita.','It is what is needed.'],
  ['Usar el techo existente como abertura de escape','Using the existing roof as an exhaust opening','No es el factor indicado.','That is not the stated factor.'],
  ['El uso inadecuado de la ventilación mecánica','Improper use of mechanical ventilation','Correcto: puede alterar la ruta de flujo.','Correct: it can alter the flow path.']])]);
