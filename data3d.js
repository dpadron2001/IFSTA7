// Stage 1 expansion, part 4: units 7 and 8.
// ===== Unit 7: Ropes and knots
XL('u7',0,[
 Q('Cuerdas','¿Para qué sirve una cuerda utilitaria?','What is a utility rope for?',2,[
  ['Para rescatar personas atrapadas en altura','To rescue people trapped at height','Nunca se usa para soportar personas.','It is never used to support people.'],
  ['Para bajar víctimas por un borde','To lower victims over an edge','Eso exige cuerda de seguridad de vida.','That requires life safety rope.'],
  ['Para tareas generales como elevar herramientas','For general tasks such as hoisting tools','Correcto: o asegurar objetos.','Correct: or securing objects.'],
  ['Para anclar a un bombero en altura','To anchor a firefighter at height','Eso exige cuerda de seguridad de vida.','That requires life safety rope.']]),
 Q('Cuerdas','En una cuerda kernmantle, ¿qué función cumple la cubierta (mantle)?','In a kernmantle rope, what does the sheath (mantle) do?',1,[
  ['Lleva casi toda la carga','Carries nearly all the load','Esa es la función del núcleo.','That is the core’s function.'],
  ['Protege al núcleo','Protects the core','Correcto: el núcleo lleva cerca del 75 % de la resistencia.','Correct: the core carries about 75 % of strength.'],
  ['Se comparte la carga por igual con el núcleo','It shares the load equally with the core','Eso es la trenza doble.','That is double braid.'],
  ['No cumple función alguna','It has no function','Protege el núcleo.','It protects the core.']]),
 Q('Cuerdas','¿Qué daño obliga a retirar una cuerda del servicio?','What damage requires removing a rope from service?',3,[
  ['Polvo seco en la superficie','Dry dust on the surface','Se limpia; no la retira.','It is cleaned; it does not remove it.'],
  ['Haber estado guardada sin uso','Having been stored unused','No es un daño.','It is not damage.'],
  ['Una etiqueta desgastada','A worn tag','No afecta a la resistencia.','It does not affect strength.'],
  ['Cortes, hilos rotos o abrasión','Cuts, broken strands or abrasion','Correcto: también calor, químicos o pérdida de flexibilidad.','Correct: also heat, chemicals or loss of flexibility.']]),
 Q('Cuerdas','¿Cómo se cuida una cuerda de fibra natural?','How is a natural fiber rope cared for?',0,[
  ['Rara vez se lava y se desecha si tiene moho','Rarely washed and discarded if moldy','Correcto: la fibra natural se degrada con la humedad.','Correct: natural fiber degrades with moisture.'],
  ['Se lava con cloro cada semana para desinfectar','Washed with bleach weekly to disinfect','El cloro la daña.','Bleach damages it.'],
  ['Se guarda húmeda para que no se reseque','Stored damp to keep it from drying out','La humedad favorece el moho.','Moisture favors mold.'],
  ['Se seca al sol directo siempre','Always dried in direct sun','No es lo indicado.','That is not recommended.']])]);
XL('u7',1,[
 Q('Nudos','Necesitas amarrar rápido una cuerda a un tubo. ¿Qué nudo usas?','You need to quickly tie a rope to a pipe. Which knot do you use?',0,[
  ['Ballestrinque','Clove hitch','Correcto: sirve para fijar a un tubo o poste.','Correct: it attaches to a pipe or post.'],
  ['Nudo de agua','Water knot','Se usa para unir cinta plana.','It joins flat webbing.'],
  ['Figura ocho con gaza','Figure eight on a bight','Forma una lazada grande, no fija a un tubo.','It forms a large loop; it does not attach to a pipe.'],
  ['Nudo simple de seguridad','Overhand safety knot','Solo remata un extremo.','It only finishes an end.']]),
 OR('Nudos','Ordena cómo izar una pértiga (hoja 7-10).','Put hoisting a pike pole in order (sheet 7-10).',[['Haz un ballestrinque en el extremo opuesto a la cabeza','Tie a clove hitch at the end opposite the head'],['Deja cuerda suficiente para una línea de viento','Leave enough rope for a tag line'],['Haz un medio ballestrinque a la mitad del mango','Tie a half hitch at mid-handle'],['Haz un medio ballestrinque en la cabeza','Tie a half hitch at the head'],['Iza la pértiga','Hoist the pole']],'La pértiga se asegura en tres puntos antes de izarla.','The pole is secured at three points before hoisting.'),
 OR('Nudos','Ordena cómo izar una manguera seca (hoja 7-12).','Put hoisting a dry hose line in order (sheet 7-12).',[['Deja caer suficiente cuerda desde donde izarás','Drop enough rope from where you will hoist'],['Dobla el extremo de la boquilla 1,5 m sobre la línea','Fold the nozzle end 1.5 m over the line'],['Haz un ballestrinque alrededor de la punta de la boquilla','Tie a clove hitch around the nozzle tip'],['Haz un medio ballestrinque a la mitad del doblez','Tie a half hitch at the middle of the fold'],['Iza la manguera','Hoist the hose']],'Se prepara la cuerda, se dobla el extremo, se hacen los nudos y al final se iza.','You prepare the rope, fold the end, tie the knots and hoist last.'),
 Q('Nudos','Al izar una escalera, ¿cómo fijas la línea de viento en el otro extremo?','When hoisting a ladder, how do you attach the tag line at the other end?',3,[
  ['Con un nudo de agua','With a water knot','Es para cinta plana.','It is for flat webbing.'],
  ['Con una figura ocho con gaza','With a figure eight on a bight','Esa va en el extremo de la lazada grande.','That goes at the end with the large loop.'],
  ['Con un nudo simple de seguridad','With an overhand safety knot','Solo remata un extremo.','It only finishes an end.'],
  ['Con un ballestrinque','With a clove hitch','Correcto: así queda una línea de viento fija.','Correct: this gives a fixed tag line.']])]);
XP('u7',[
 Q('Cuerdas','¿Qué norma NFPA se aplica a la cuerda de seguridad de vida?','Which NFPA standard applies to life safety rope?',1,[
  ['NFPA 1962','NFPA 1962','Es de mangueras.','It is for hose.'],
  ['NFPA 1983','NFPA 1983','Correcto: cuerdas y equipos de rescate para uso de vida.','Correct: rescue ropes and equipment for life-safety use.'],
  ['NFPA 1931','NFPA 1931','Es de escaleras portátiles.','It is for ground ladders.'],
  ['NFPA 1901','NFPA 1901','Es de vehículos de bomberos.','It is for fire apparatus.']]),
 Q('Cuerdas','¿Qué NO debes hacer con una cuerda utilitaria?','What must you NOT do with a utility rope?',3,[
  ['Elevar herramientas','Hoist tools','Es un uso correcto.','That is a proper use.'],
  ['Asegurar objetos','Secure objects','Es un uso correcto.','That is a proper use.'],
  ['Usarla para tareas generales','Use it for general tasks','Es un uso correcto.','That is a proper use.'],
  ['Usarla para soportar a una persona','Use it to support a person','Correcto: eso exige cuerda de seguridad de vida.','Correct: that requires life safety rope.']]),
 Q('Cuerdas','¿Qué diferencia a una cuerda sintética de una natural al mojarse?','How does a synthetic rope differ from a natural one when wet?',0,[
  ['Absorbe menos agua y es más ligera','It absorbs less water and is lighter','Correcto: además dura más.','Correct: it also lasts longer.'],
  ['Absorbe más agua y pesa más','It absorbs more water and weighs more','Eso es la fibra natural.','That is natural fiber.'],
  ['Se pudre más rápido','It rots faster','La natural se degrada más rápido.','Natural fiber degrades faster.'],
  ['No cambia en nada','It is no different','Sí hay diferencias.','There are differences.']]),
 Q('Cuerdas','¿Cuándo se registra una cuerda como retirada?','When is a rope recorded as retired?',2,[
  ['Cada vez que se guarda tras el uso','Each time it is stored after use','El retiro es al final de su vida útil.','Retirement is at end of service life.'],
  ['Solo si se pierde en un incidente','Only if lost at an incident','El retiro es al final de su vida útil.','Retirement is at end of service life.'],
  ['Al retirarla del servicio, con su fecha','When removed from service, with the date','Correcto: queda en su registro.','Correct: it stays in its log.'],
  ['Nunca, porque se borra el registro','Never, because the log is erased','El registro se conserva.','The log is kept.']]),
 Q('Cuerdas','¿Qué función cumple un nudo de agua?','What does a water knot do?',1,[
  ['Fija a un poste','Attaches to a post','Eso es el ballestrinque.','That is the clove hitch.'],
  ['Une dos extremos de cinta plana','Joins two ends of flat webbing','Correcto: se usa con cinta plana.','Correct: it is used with flat webbing.'],
  ['Crea un lazo de anclaje','Creates an anchor loop','Eso es la figura ocho.','That is the figure eight.'],
  ['Remata el extremo de la cuerda','Finishes the rope end','Eso es el nudo simple.','That is the overhand knot.']]),
 Q('Nudos','¿Cuántos medios ballestrinques se hacen al izar un hacha?','How many half hitches are tied when hoisting an axe?',2,[
  ['Ninguno, solo el ballestrinque','None, only the clove hitch','Se hacen dos.','Two are tied.'],
  ['Uno, a la mitad del mango','One, at mid-handle','Se hacen dos: a la mitad y al final del mango.','Two are tied: mid-handle and at the end.'],
  ['Dos: a la mitad y al final del mango','Two: mid-handle and at the end of the handle','Correcto: después del ballestrinque y la vuelta en la cabeza.','Correct: after the clove hitch and the turn at the head.'],
  ['Cuatro, a lo largo del mango','Four, along the handle','Se hacen dos.','Two are tied.']]),
 Q('Nudos','Al izar una pértiga, ¿dónde va el ballestrinque?','When hoisting a pike pole, where does the clove hitch go?',3,[
  ['En la cabeza de la pértiga','At the head of the pole','En la cabeza va un medio ballestrinque.','A half hitch goes at the head.'],
  ['A la mitad del mango de la pértiga','At the middle of the pole’s handle','A la mitad va un medio ballestrinque.','A half hitch goes at mid-handle.'],
  ['En la mano del bombero que iza','In the hand of the firefighter hoisting','No se hace en la mano.','It is not tied in the hand.'],
  ['En el extremo opuesto a la cabeza','At the end opposite the head','Correcto: deja cuerda para la línea de viento.','Correct: leave rope for the tag line.']]),
 Q('Nudos','Al izar una escalera, ¿qué haces con la lazada grande?','When hoisting a ladder, what do you do with the large loop?',0,[
  ['La pones bajo el tercer peldaño y la abres','Put it under the third rung and open it','Correcto: luego se aprieta alrededor de los peldaños.','Correct: then it is tightened around the rungs.'],
  ['La atas al mango de un hacha para izarla juntas','Tie it to an axe handle to hoist them together','Eso no es parte de izar una escalera.','That is not part of hoisting a ladder.'],
  ['La dejas suelta en el suelo junto a la escalera','Leave it loose on the ground beside the ladder','Debe ajustarse a la escalera.','It must be fitted to the ladder.'],
  ['La cortas para formar dos cuerdas más cortas','Cut it to make two shorter ropes','No se corta.','It is not cut.']]),
 Q('Nudos','Antes de izar un objeto, ¿qué haces con la cuerda?','Before hoisting an object, what do you do with the rope?',1,[
  ['La dejas lo más corta posible para ahorrar peso','Leave it as short as possible to save weight','Debe llegar hasta donde se izará.','It must reach where you will hoist.'],
  ['Dejas caer suficiente cuerda desde arriba','Drop enough rope from above','Correcto: es el primer paso de las hojas de izado.','Correct: it is step one in the hoisting sheets.'],
  ['La lavas con detergente y la secas al sol','Wash it with detergent and dry it in the sun','No es parte del izado.','It is not part of hoisting.'],
  ['La atas a tu cintura para no soltarla','Tie it to your waist so you do not drop it','No es parte del procedimiento.','It is not part of the procedure.']]),
 Q('Cuerdas','¿Por qué se desecha una cuerda natural con moho?','Why is moldy natural rope discarded?',2,[
  ['Porque se ve poco profesional','Because it looks unprofessional','Es por la degradación del material.','It is because of material degradation.'],
  ['Porque pesa menos','Because it weighs less','No es la razón.','That is not the reason.'],
  ['Porque el moho indica degradación','Because mold indicates degradation','Correcto: pierde resistencia.','Correct: it loses strength.'],
  ['Porque cambia de color','Because it changes color','No es la razón.','That is not the reason.']]),
 Q('Cuerdas','¿Qué puede hacer una cinta en un rescate técnico?','What can webbing do in technical rescue?',0,[
  ['Asegurar cargas e inmovilizar víctimas','Secure loads and immobilize victims','Correcto: también marcar rutas.','Correct: also mark routes.'],
  ['Reemplazar toda cuerda de vida','Replace all life safety rope','No sustituye a la cuerda de vida.','It does not replace life safety rope.'],
  ['Cortar cerrojos','Cut bolts','No es su función.','That is not its function.'],
  ['Servir de manguera de succión','Serve as a suction hose','No es su función.','That is not its function.']])]);
// ===== Unit 8: Ground ladders
XL('u8',0,[
 Q('Escaleras','¿Para qué sirve el trinquete de una escalera de extensión?','What is the pawl on an extension ladder for?',1,[
  ['Para izar la sección corrediza','To raise the fly section','Eso lo hace la driza.','The halyard does that.'],
  ['Para asegurar la sección extendida','To lock the extended section','Correcto: evita que se deslice.','Correct: it keeps it from sliding.'],
  ['Para apoyar la escalera en el suelo','To rest the ladder on the ground','Eso lo hacen las zapatas.','The feet do that.'],
  ['Para unir los peldaños','To join the rungs','No es su función.','That is not its function.']]),
 Q('Escaleras','¿Qué escalera sirve para acceso rápido a estructuras bajas?','Which ladder suits quick access to low structures?',0,[
  ['La sencilla','The straight ladder','Correcto: es liviana y rápida.','Correct: it is light and quick.'],
  ['La de techo','The roof ladder','Se usa sobre techos inclinados.','It is used on pitched roofs.'],
  ['La de extensión, siempre','The extension ladder, always','Es más versátil pero más pesada.','It is more versatile but heavier.'],
  ['Ninguna','None','Hay una pensada para eso.','One is made for that.']]),
 Q('Escaleras','¿Cuándo se limpian las escaleras?','When are ladders cleaned?',2,[
  ['Solo una vez al año en inspección','Only once a year at inspection','Se limpian tras cada uso.','They are cleaned after each use.'],
  ['Nunca, para no dañar las partes móviles','Never, to avoid damaging moving parts','Se limpian tras cada uso.','They are cleaned after each use.'],
  ['Tras cada uso o contaminación','After each use or contamination','Correcto: por ejemplo con humo o químicos.','Correct: for example with smoke or chemicals.'],
  ['Solo si están rotas o dobladas','Only if broken or bent','Se limpian aunque estén bien.','They are cleaned even if intact.']]),
 Q('Escaleras','¿Qué incluye el mantenimiento de una escalera?','What does ladder maintenance include?',3,[
  ['Pintar los peldaños y los largueros cada mes','Painting the rungs and rails monthly','La pintura puede ocultar daños.','Paint can hide damage.'],
  ['Guardarla al aire libre bajo el camión','Storing it outdoors under the truck','Se almacena protegida del sol y del clima.','It is stored protected from sun and weather.'],
  ['Quitar las zapatas para que no se oxiden','Removing the feet so they do not rust','Las zapatas son necesarias.','The feet are necessary.'],
  ['Lubricar partes móviles y reemplazar las dañadas','Lubricating moving parts and replacing damaged ones','Correcto: y mantenerla limpia y seca.','Correct: and keeping it clean and dry.']])]);
XL('u8',1,[
 Q('Uso de escaleras','¿Cómo calculas el tamaño de la escalera que necesitas?','How do you work out the ladder size you need?',0,[
  ['Altura de la estructura más 3 a 5 peldaños','Structure height plus 3 to 5 rungs','Correcto: además de mantener el ángulo.','Correct: plus keeping the angle.'],
  ['La mitad de la altura de la estructura','Half the height of the structure','Quedaría corta.','It would be too short.'],
  ['La más larga que haya en el camión','The longest on the truck','Debe ser la adecuada, no la mayor.','It must be the right one, not the longest.'],
  ['Cualquiera, el tamaño no importa mucho','Any, size does not matter much','El tamaño es crítico.','Size is critical.']]),
 Q('Uso de escaleras','Al subir por una escalera, ¿qué NO debes llevar en la mano?','When climbing a ladder, what must you NOT carry in your hand?',2,[
  ['Nada, solo agarrarte','Nothing, just grip','Es lo correcto.','That is correct practice.'],
  ['Un guante','A glove','Los guantes forman parte del EPP.','Gloves are part of PPE.'],
  ['Objetos pesados','Heavy objects','Correcto: se mantienen tres puntos de contacto.','Correct: three points of contact are kept.'],
  ['La radio','The radio','Va sujeta al EPP.','It is attached to PPE.']]),
 OR('Uso de escaleras','Ordena la segunda parte del levantamiento de una escalera de extensión (hoja 8-4).','Put the second half of raising an extension ladder in order (sheet 8-4).',[['Controla con la driza la elevación de la sección corrediza','Use the halyard to control raising the fly section'],['Acomoda los trinquetes a la altura deseada, 3 a 5 peldaños arriba','Set the pawls at the desired height, 3 to 5 rungs up'],['Jala la base hasta tener el ángulo apropiado','Pull the base until you have the right angle'],['Asegura la driza con un ballestrinque','Secure the halyard with a clove hitch']],'Primero se extiende, luego se fija la altura, se ajusta el ángulo y se asegura la driza.','First you extend, then set the height, adjust the angle and secure the halyard.'),
 Q('Uso de escaleras','¿Cómo bajas una escalera de extensión?','How do you lower an extension ladder?',1,[
  ['Soltando la driza de golpe','Letting go of the halyard at once','Se baja con control.','It is lowered with control.'],
  ['En orden contrario a como se elevó','In the reverse order from raising','Correcto: con control de la driza y de la base.','Correct: with control of the halyard and the base.'],
  ['Dejándola caer hacia atrás','Letting it fall backward','Es peligroso.','It is dangerous.'],
  ['Con un solo movimiento rápido','With one fast movement','Se baja con control.','It is lowered with control.']])]);
XP('u8',[
 Q('Escaleras','¿Qué se busca al inspeccionar una escalera?','What do you look for when inspecting a ladder?',0,[
  ['Deformaciones, peldaños dañados y pernos sueltos','Deformation, damaged rungs and loose bolts','Correcto: la cuerda se revisa en escaleras de extensión.','Correct: rope is checked on extension ladders.'],
  ['Solo el color y el brillo de la pintura','Only the paint color and shine','No indica su estado.','It does not indicate condition.'],
  ['Solo su peso y su longitud total','Only its weight and total length','No indica su estado.','It does not indicate condition.'],
  ['Solo el nombre y el logo del fabricante','Only the manufacturer’s name and logo','No indica su estado.','It does not indicate condition.']]),
 Q('Escaleras','¿Cómo se montan las escaleras en el camión?','How are ladders mounted on the truck?',1,[
  ['Sueltas, para sacarlas rápido','Loose, to pull them out fast','Se aseguran para el viaje.','They are secured for travel.'],
  ['En soportes y aseguradas con abrazaderas o cierres','In brackets secured with clamps or latches','Correcto: así no se mueven durante el viaje.','Correct: so they do not move during travel.'],
  ['Colgadas fuera de la carrocería','Hung outside the body','Se montan en soportes.','They are mounted in brackets.'],
  ['Dentro de la cabina con la tripulación','Inside the cab with the crew','Se montan en soportes del camión.','They are mounted in truck brackets.']]),
 Q('Uso de escaleras','¿Cómo se transporta una escalera pesada?','How is a heavy ladder carried?',2,[
  ['Entre cuatro personas en diagonal','By four people on a diagonal','Se carga entre dos y paralela al suelo.','It is carried by two, parallel to the ground.'],
  ['Arrastrándola por el suelo','Dragging it on the ground','Se levanta y se carga.','It is lifted and carried.'],
  ['Entre dos personas, paralela al suelo','By two people, parallel to the ground','Correcto: mirando la trayectoria y con guantes.','Correct: watching the path and wearing gloves.'],
  ['Sobre la cabeza con una mano','Overhead with one hand','No es seguro.','It is not safe.']]),
 Q('Uso de escaleras','¿Qué significa la relación 1:4 del ángulo de la escalera?','What does the 1:4 ratio of the ladder angle mean?',3,[
  ['Que la base va pegada a la pared','That the base sits against the wall','Es una separación, no pegada.','It is a setback, not against the wall.'],
  ['Que se necesitan cuatro bomberos para erguirla','That four firefighters are needed to raise it','No se refiere al personal.','It does not refer to personnel.'],
  ['Que la escalera mide cuatro metros','That the ladder is four meters long','No se refiere a la longitud.','It does not refer to length.'],
  ['La base se separa un cuarto de la altura','The base sits out a quarter of the height','Correcto: da unos 75 grados.','Correct: it gives about 75 degrees.']]),
 Q('Uso de escaleras','¿Cómo se levanta una escalera entre dos bomberos?','How do two firefighters raise a ladder?',0,[
  ['Uno sujeta la base y otro la extiende','One holds the base and the other extends it','Correcto: se coordinan para mantener el control.','Correct: they coordinate to keep control.'],
  ['Los dos empujan la parte superior hacia arriba','Both push the top upward','Nadie asegura la base.','No one secures the base.'],
  ['Uno la levanta y el otro mira','One raises it and the other watches','Los dos deben participar.','Both must take part.'],
  ['Cada uno sostiene una zapata','Each holds a foot','No es el método descrito.','It is not the described method.']]),
 Q('Uso de escaleras','¿Qué haces con una víctima consciente en una escalera?','What do you do with a conscious victim on a ladder?',1,[
  ['La dejas bajar sola sin ayuda','Let her climb down alone without help','Se le guía y asegura.','She is guided and secured.'],
  ['La guías y la aseguras mientras colabora','Guide and secure her while she helps','Correcto: puede colaborar a diferencia de una víctima inconsciente.','Correct: she can help, unlike an unconscious victim.'],
  ['La cargas sobre el hombro sin hablar','Carry her on your shoulder without speaking','Puede colaborar.','She can help.'],
  ['La amarras con una cuerda utilitaria','Tie her with a utility rope','No se usa cuerda utilitaria para personas.','Utility rope is not used for people.']]),
 Q('Uso de escaleras','¿Qué verificas en el área antes de levantar una escalera?','What do you check in the area before raising a ladder?',2,[
  ['El color y el material de la fachada','The color and material of the facade','No es relevante.','It is not relevant.'],
  ['La hora del día en que empezó el fuego','The time of day the fire started','No es relevante.','It is not relevant.'],
  ['Cables eléctricos y obstáculos elevados','Power lines and overhead obstacles','Correcto: es el primer paso de las hojas 8-2 y 8-4.','Correct: it is step one of sheets 8-2 and 8-4.'],
  ['Si hay público mirando desde la calle','Whether people are watching from the street','No es relevante.','It is not relevant.']]),
 Q('Escaleras','¿Dónde se almacenan las escaleras?','Where are ladders stored?',3,[
  ['A la intemperie, bajo la lluvia y el sol','Outdoors, in rain and sun','Se protegen del sol y el clima extremo.','They are protected from sun and extreme weather.'],
  ['Junto a químicos y solventes del taller','Next to workshop chemicals and solvents','Pueden dañarlas.','They can damage them.'],
  ['Mojadas, para que no se resequen','Wet, so they do not dry out','Se mantienen limpias y secas.','They are kept clean and dry.'],
  ['Limpias, secas y protegidas del sol y el clima','Clean, dry and protected from sun and weather','Correcto: es parte del mantenimiento general.','Correct: it is part of general maintenance.']]),
 Q('Uso de escaleras','¿Por qué se asegura una escalera por el pie?','Why is a ladder footed?',0,[
  ['Para evitar que resbale en la base','To keep it from slipping at the base','Correcto: puede hacerlo otro bombero o una herramienta.','Correct: another firefighter or a tool can do it.'],
  ['Para que pese más en la parte superior','To make it heavier at the top','No es el objetivo.','That is not the goal.'],
  ['Para medir el ángulo','To measure the angle','No es el objetivo.','That is not the goal.'],
  ['Para extender la sección corrediza','To extend the fly section','Eso lo hace la driza.','The halyard does that.']]),
 Q('Uso de escaleras','¿Qué factor del terreno afecta al posicionar la escalera?','Which ground factor affects ladder positioning?',1,[
  ['El color y la textura del suelo','The color and texture of the ground','No afecta.','It does not matter.'],
  ['La superficie del suelo y su estabilidad','The ground surface and its stability','Correcto: junto con el viento y los obstáculos.','Correct: along with wind and obstacles.'],
  ['La marca y el modelo de las botas','The brand and model of the boots','No afecta.','It does not matter.'],
  ['La temperatura del aire únicamente','Air temperature only','No es el factor indicado.','It is not the stated factor.']])]);
