// Stage 1 expansion, part 3: units 5 and 6.
// ===== Unit 5: PPE and SCBA
XL('u5',0,[
 Q('EPP','Para que el protector dorsal quede bajo la chaqueta, ¿cuándo te pones la capucha?','So the back shield sits under the jacket, when do you put on the hood?',0,[
  ['Antes de la chaqueta','Before the jacket','Correcto: así queda una capa continua de protección.','Correct: this gives a continuous layer of protection.'],
  ['Después del casco','After the helmet','El casco va después de la chaqueta.','The helmet goes on after the jacket.'],
  ['Al final, sobre la chaqueta','Last, over the jacket','Así el protector dorsal quedaría fuera.','The back shield would end up outside.'],
  ['Después de los guantes','After the gloves','Los guantes van al final.','Gloves go on last.']]),
 Q('EPP','¿Qué tipo de ropa interior se recomienda bajo el EPP?','What kind of underwear is recommended under PPE?',1,[
  ['100 % de nailon','100 % nylon','Se derrite con el calor y se pega a la piel.','It melts with heat and sticks to skin.'],
  ['100 % de algodón','100 % cotton','Correcto: no debe reducir la efectividad del EPP externo.','Correct: it must not reduce the outer PPE’s effectiveness.'],
  ['100 % de poliéster','100 % polyester','Se derrite con el calor y se pega a la piel.','It melts with heat and sticks to skin.'],
  ['Cualquiera, da igual','Any, it makes no difference','El material importa.','The material matters.']]),
 Q('EPP','¿Qué indica el color de la carcasa del casco?','What does the helmet shell color indicate?',2,[
  ['La talla del casco','The helmet size','No es lo que indica el color.','That is not what color indicates.'],
  ['El año de fabricación','The year of manufacture','Eso se ve en la etiqueta.','That is on the label.'],
  ['El rango o puesto de quien lo usa','The rank or role of the wearer','Correcto: ayuda a identificar al personal.','Correct: it helps identify personnel.'],
  ['La temperatura que resiste','The temperature it resists','No es lo que indica el color.','That is not what color indicates.']]),
 Q('EPP','¿Qué prendas del EPP estructural deben llevar bandas reflectivas según NFPA 1971?','Which structural PPE garments must have reflective bands under NFPA 1971?',3,[
  ['Solo el casco y la capucha','Only the helmet and hood','También las chaquetas y los pantalones.','Jackets and pants too.'],
  ['Solo las botas y los guantes','Only the boots and gloves','También las chaquetas y los pantalones.','Jackets and pants too.'],
  ['Ninguna prenda del conjunto','No garment in the ensemble','NFPA 1971 sí las exige.','NFPA 1971 does require them.'],
  ['Las chaquetas y los pantalones','Jackets and pants','Correcto: las bandas aumentan la visibilidad.','Correct: the bands increase visibility.']])]);
XL('u5',1,[
 Q('SCBA','Además de sonar por inmovilidad, ¿cómo se activa el PASS?','Besides sounding when motionless, how is the PASS activated?',1,[
  ['Al cerrar la válvula del cilindro','By closing the cylinder valve','No se activa por eso.','It is not activated by that.'],
  ['Al presionar el botón de emergencia','By pressing the emergency button','Correcto: también suena si estás inmóvil más de 30 segundos.','Correct: it also sounds if you are motionless over 30 seconds.'],
  ['Al subir la temperatura','When temperature rises','No es su activación.','That is not its trigger.'],
  ['Al cambiar de canal de radio','When changing radio channel','No es su activación.','That is not its trigger.']]),
 Q('SCBA','¿En cuál de estas situaciones necesitas protección respiratoria?','In which of these situations do you need respiratory protection?',2,[
  ['Aire limpio sin humo ni partículas','Clean air with no smoke or particles','No hay riesgo respiratorio.','There is no respiratory hazard.'],
  ['Oxígeno al 21 %','Oxygen at 21 %','Es aire normal.','It is normal air.'],
  ['Oxígeno por debajo de 19,5 %','Oxygen below 19.5 %','Correcto: es una atmósfera deficiente en oxígeno.','Correct: it is an oxygen-deficient atmosphere.'],
  ['Una atmósfera sin gases ni partículas','An atmosphere with no gases or particles','No hay riesgo respiratorio.','There is no respiratory hazard.']]),
 Q('SCBA','¿Qué comprueba un bombero antes de ponerse el SCBA?','What does a firefighter check before donning the SCBA?',0,[
  ['Aire, regulador, correas, máscara y PASS','Air, regulator, straps, facepiece and PASS','Correcto: todo debe funcionar antes de entrar.','Correct: everything must work before entering.'],
  ['Solo el color y la marca del cilindro','Only the cylinder color and brand','No dice nada de su funcionamiento.','It says nothing about operation.'],
  ['Solo el nivel de aire del cilindro','Only the cylinder air level','Hay más componentes críticos.','There are more critical components.'],
  ['Solo la máscara facial y el visor','Only the facepiece and visor','Hay más componentes críticos.','There are more critical components.']]),
 OR('SCBA','Ordena la colocación del SCBA, método sobre la cabeza (hoja 5-2).','Put SCBA donning in order, over-the-head method (sheet 5-2).',[['Revisa que el cilindro esté a más de 90 %','Check the cylinder is over 90 % full'],['Abre la válvula del cilindro','Open the cylinder valve'],['Verifica el manómetro y el regulador','Check the gauge and regulator'],['Eleva el SCBA sobre la cabeza con los codos hacia los bucles','Raise the SCBA overhead with elbows toward the loops'],['Abrocha y ajusta las correas del pecho y la cintura','Fasten and adjust the chest and waist straps']],'Primero compruebas el equipo, luego te lo colocas y ajustas.','First you check the equipment, then you put it on and adjust it.')]);
XP('u5',[
 MA('SCBA','Une cada componente del SCBA con su función.','Match each SCBA component with its function.',[[['Cilindro','Cylinder'],['Almacena el aire comprimido','Stores compressed air']],[['Regulador','Regulator'],['Controla la presión del aire','Controls air pressure']],[['Manómetro o HUD','Gauge or HUD'],['Muestra la presión disponible','Shows available pressure']],[['PASS','PASS'],['Alarma de seguridad personal','Personal safety alarm']]],'Cada componente cumple una función distinta.','Each component has a different function.'),
 Q('SCBA','¿Qué indica que debes salir de inmediato de un entorno peligroso?','What indicates you should leave a hazardous environment at once?',0,[
  ['Un nivel bajo de aire','A low air level','Correcto: también un fallo del equipo o una lesión.','Correct: also equipment failure or an injury.'],
  ['Aire suficiente para dos salidas','Enough air for two exits','No es motivo para salir.','It is no reason to leave.'],
  ['Una orden de continuar por parte del supervisor','A supervisor order to continue','Las indicaciones del supervisor pueden ordenar salir, no lo contrario por sí solas.','Supervisor directions can order exit; this alone is not a trigger.'],
  ['Un compañero sin lesiones y equipo funcionando','A teammate unhurt and equipment working','No es un indicador de salida.','It is not an exit indicator.']]),
 Q('SCBA','¿Cuál de estas es una técnica de salida sin emergencia?','Which of these is a no-emergency exit technique?',3,[
  ['Salir por la ventana más cercana a la carrera','Run out the nearest window','No es una técnica planeada.','It is not a planned technique.'],
  ['Quedarse hasta que el aire se agote','Stay until the air runs out','Pone en riesgo al bombero.','It puts the firefighter at risk.'],
  ['Separarse del equipo para salir antes','Split from the crew to exit sooner','Rompe la rendición de cuentas.','It breaks accountability.'],
  ['Moverse a una zona segura o punto de encuentro','Move to a safe zone or rally point','Correcto: es una de las tres técnicas.','Correct: it is one of the three techniques.']]),
 Q('SCBA','¿En qué consiste la evacuación táctica escalonada?','What does a staggered tactical evacuation involve?',1,[
  ['Todos salen a la vez dejando el equipo','Everyone leaves at once, leaving the gear','No es escalonada.','It is not staggered.'],
  ['Salen uno a uno mientras el equipo sigue operando','They leave one by one while the crew keeps operating','Correcto: se mantiene la operación.','Correct: the operation continues.'],
  ['Solo sale el oficial','Only the officer leaves','No es lo que describe.','That is not what it describes.'],
  ['Salen por ventanas altas','They leave by upper windows','No es lo que describe.','That is not what it describes.']]),
 Q('SCBA','Vas a reemplazar un cilindro de SCBA. ¿Qué haces antes de desconectar el equipo?','You will replace an SCBA cylinder. What do you do before disconnecting?',2,[
  ['Quitas el cilindro con la válvula abierta','Remove the cylinder with the valve open','Primero se cierra la válvula.','The valve is closed first.'],
  ['Conectas el cilindro nuevo antes que nada','Connect the new cylinder first','Antes se libera la presión del equipo.','The pressure is released first.'],
  ['Cierras la válvula y liberas la presión','Close the valve and release the pressure','Correcto: son los pasos 2 y 3 de la hoja 5-8.','Correct: steps 2 and 3 of sheet 5-8.'],
  ['Pruebas la alarma de baja presión','Test the low-pressure alarm','Eso se hace con el cilindro nuevo.','That is done with the new cylinder.']]),
 Q('SCBA','Ya colocaste el cilindro lleno. ¿Qué haces al abrir la válvula?','You installed the full cylinder. What do you do when opening the valve?',0,[
  ['Escuchas la alarma y posibles fugas','Listen for the alarm and possible leaks','Correcto: después conectas el regulador y respiras normal.','Correct: then connect the regulator and breathe normally.'],
  ['La abres de golpe y te alejas','Open it fast and step away','Se abre con cuidado y se revisa.','It is opened carefully and checked.'],
  ['La dejas cerrada hasta entrar','Leave it closed until entry','Debe comprobarse antes de usarlo.','It must be checked before use.'],
  ['Ignoras los manómetros','Ignore the gauges','Hay que verificar el cilindro y ambos manómetros.','The cylinder and both gauges must be checked.']]),
 MA('EPP','Une cada norma NFPA con el equipo que cubre.','Match each NFPA standard with the equipment it covers.',[[['NFPA 1971','NFPA 1971'],['EPP para incendios estructurales','Structural firefighting PPE']],[['NFPA 1975','NFPA 1975'],['Ropa de trabajo para bomberos','Station and work wear for firefighters']],[['NFPA 1977','NFPA 1977'],['EPP para incendios forestales','Wildland firefighting PPE']],[['NFPA 1851','NFPA 1851'],['Cuidado y mantenimiento del EPP','PPE care and maintenance']]],'Cada norma cubre un tipo de ropa o equipo distinto.','Each standard covers a different type of clothing or equipment.'),
 Q('EPP','¿Qué deben permitir los guantes de protección?','What must protective gloves allow?',1,[
  ['Solo máxima protección, aunque no haya tacto','Only maximum protection, even without feel','Deben dar destreza y tacto.','They must give dexterity and feel.'],
  ['Suficiente destreza y tacto para trabajar con eficacia','Enough dexterity and feel to work effectively','Correcto: además de proteger manos y muñecas.','Correct: besides protecting hands and wrists.'],
  ['Quitarse sin dejar el sello de la muñeca','Coming off without a wrist seal','Deben cubrir la muñequera y formar un sello.','They must cover the wristlet and form a seal.'],
  ['Ser de cualquier material','Be of any material','Deben cumplir con la NFPA.','They must meet the NFPA.']]),
 Q('EPP','¿Qué características tienen las botas contra incendios?','What features do firefighting boots have?',3,[
  ['Suela de goma sin refuerzo','Plain rubber sole','Tienen suela interior de acero.','They have a steel inner sole.'],
  ['Caña corta que se usa sobre el pantalón','Short top worn over the pants','La parte superior se ajusta dentro del pantalón.','The top fits inside the pants.'],
  ['Sin puntera, para mayor movilidad','No toe cap, for mobility','Llevan puntera de acero o reforzada.','They have a steel or reinforced toe.'],
  ['Suela interior de acero y puntera reforzada','Steel inner sole and reinforced toe','Correcto: la bota se ajusta dentro del pantalón para formar barrera.','Correct: the boot fits inside the pants to form a barrier.']]),
 Q('EPP','¿Por qué el visor del casco no basta como protección ocular?','Why is the helmet visor not enough as eye protection?',2,[
  ['Porque es demasiado pesado para el casco','Because it is too heavy for the helmet','No es la razón.','That is not the reason.'],
  ['Porque protege demasiado y limita la visión','Because it protects too much and limits vision','No es la razón.','That is not the reason.'],
  ['No protege de partículas ni salpicaduras','It does not protect against particles or splashes','Correcto: se usan gafas u otra protección ocular primaria.','Correct: goggles or other primary eye protection are used.'],
  ['Porque se empaña siempre con el calor','Because it always fogs with heat','No es la razón dada.','That is not the stated reason.']]),
 Q('EPP','¿Con qué forma la capucha un sello?','What does the hood form a seal with?',0,[
  ['La pieza facial del SCBA','The SCBA facepiece','Correcto: su borde elástico se ajusta firmemente.','Correct: its elastic edge fits snugly.'],
  ['El casco solamente','The helmet only','Se sella con la pieza facial.','It seals with the facepiece.'],
  ['Las botas','The boots','No tiene relación con las botas.','It has nothing to do with boots.'],
  ['Los guantes','The gloves','No es su función.','That is not its function.']]),
 Q('SCBA','¿Qué sistemas rellenan los cilindros de SCBA?','Which systems refill SCBA cylinders?',1,[
  ['Solo cilindros de oxígeno hospitalario','Only hospital oxygen cylinders','Se usa aire respirable comprimido.','Compressed breathing air is used.'],
  ['Compresores de alta presión y cascada','High-pressure compressors and cascade','Correcto: son los tres sistemas más usados.','Correct: these are the three most used systems.'],
  ['Bombas de agua del camión de bomberos','Water pumps of the fire truck','No llenan cilindros de aire.','They do not fill air cylinders.'],
  ['Sopladores de ventilación','Ventilation fans','No llenan cilindros.','They do not fill cylinders.']]),
 Q('EPP','¿Cuál es una consecuencia de usar EPP sin limpiar tras un incendio?','What is a consequence of wearing PPE uncleaned after a fire?',2,[
  ['Se vuelve más ligero y flexible con el uso','It becomes lighter and more flexible with use','No es una consecuencia.','That is not a consequence.'],
  ['Protege mejor por acumular capas','It protects better by building up layers','Pierde efectividad.','It loses effectiveness.'],
  ['Retiene contaminantes como carcinógenos','It retains contaminants such as carcinogens','Correcto: por eso importa NFPA 1851.','Correct: that is why NFPA 1851 matters.'],
  ['Cambia el color de rango de la prenda','The garment’s rank color changes','No es una consecuencia.','That is not a consequence.']])]);
// ===== Unit 6: Portable extinguishers
XL('u6',0,[
 Q('Clases de fuego','Hay un fuego de papel, madera y tela. ¿Qué clase es?','There is a fire in paper, wood and cloth. What class is it?',0,[
  ['Clase A','Class A','Correcto: son combustibles ordinarios.','Correct: they are ordinary combustibles.'],
  ['Clase B','Class B','Son líquidos y gases inflamables.','Those are flammable liquids and gases.'],
  ['Clase C','Class C','Son equipos eléctricos energizados.','Those are energized electrical equipment.'],
  ['Clase K','Class K','Son aceites de cocina.','Those are cooking oils.']]),
 Q('Clases de fuego','Hay un fuego de gasolina. ¿Qué clase es?','There is a gasoline fire. What class is it?',1,[
  ['Clase A','Class A','Es un combustible ordinario.','That is an ordinary combustible.'],
  ['Clase B','Class B','Correcto: líquidos y gases inflamables.','Correct: flammable liquids and gases.'],
  ['Clase D','Class D','Son metales combustibles.','Those are combustible metals.'],
  ['Clase K','Class K','Son aceites de cocina.','Those are cooking oils.']]),
 Q('Clases de fuego','Antes de usar agua en un fuego eléctrico, ¿qué debes hacer?','Before using water on an electrical fire, what must you do?',3,[
  ['Nada, el agua es segura','Nothing, water is safe','El agua conduce electricidad.','Water conducts electricity.'],
  ['Cubrir el equipo con espuma','Cover the equipment with foam','No sustituye cortar la energía.','It does not replace cutting power.'],
  ['Alejarte sin actuar','Walk away without acting','Primero se puede desenergizar y luego atacar.','You can de-energize first and then attack.'],
  ['Cortar la energía al equipo','Cut power to the equipment','Correcto: después ya no es clase C.','Correct: afterward it is no longer class C.']]),
 Q('Clases de fuego','En 20-B:C, ¿qué significa el 20?','In 20-B:C, what does the 20 mean?',2,[
  ['Que dura veinte minutos de descarga','That it lasts twenty minutes of discharge','No mide tiempo de descarga.','It does not measure discharge time.'],
  ['Que pesa veinte libras con el agente','That it weighs twenty pounds with the agent','No mide el peso.','It does not measure weight.'],
  ['Apaga un fuego B veinte veces mayor que 1-B','It puts out a class B fire twenty times larger than 1-B','Correcto: el número multiplica el potencial.','Correct: the number multiplies the rating.'],
  ['Que sirve a veinte clases de fuego','That it serves twenty classes of fire','No cuenta clases.','It does not count classes.']])]);
XL('u6',1,[
 Q('Uso del extintor','Antes de acercarte al fuego con el extintor, ¿qué identificas?','Before approaching the fire with the extinguisher, what do you identify?',1,[
  ['Quién provocó el fuego','Who caused the fire','No es lo que debes identificar.','That is not what you must identify.'],
  ['Una ruta de evacuación segura','A safe escape route','Correcto: y también la clase de fuego.','Correct: and also the fire class.'],
  ['El precio del extintor','The extinguisher’s price','No es relevante.','It is not relevant.'],
  ['Cuánto tiempo lleva encendido','How long it has been burning','No es lo que debes identificar.','That is not what you must identify.']]),
 Q('Uso del extintor','¿En qué posición llevas el extintor al fuego?','In what position do you carry the extinguisher to the fire?',0,[
  ['Vertical','Upright','Correcto: así se opera con seguridad.','Correct: this is how it is operated safely.'],
  ['Acostado sobre el hombro','Lying on the shoulder','No es la posición indicada.','It is not the stated position.'],
  ['Boca abajo','Upside down','No es la posición indicada.','It is not the stated position.'],
  ['Rodando por el piso','Rolling on the floor','No es la posición indicada.','It is not the stated position.']]),
 Q('Uso del extintor','¿Cómo se libera el agente al comenzar?','How is the agent released at the start?',2,[
  ['En una descarga continua desde el inicio','In one continuous discharge from the start','Primero va una ráfaga corta.','A short burst goes first.'],
  ['Con el pasador puesto','With the pin in place','Primero se hala el pasador.','The pin is pulled first.'],
  ['Una ráfaga corta de prueba y luego continuo','A short test burst, then continuous','Correcto: así dice la hoja 6-1.','Correct: as sheet 6-1 says.'],
  ['Solo en ráfagas cortas','Only in short bursts','Después de la prueba se descarga continuo.','After the test it discharges continuously.']]),
 Q('Uso del extintor','Terminaste de usar el extintor. ¿Qué haces?','You finished using the extinguisher. What do you do?',3,[
  ['Lo vuelves a colgar como si nada','Hang it back as if nothing happened','Debe recargarse.','It must be recharged.'],
  ['Lo dejas en el lugar del fuego','Leave it at the fire site','No se abandona.','It is not left behind.'],
  ['Lo tiras para ahorrar tiempo','Throw it away to save time','Se recarga y reutiliza.','It is recharged and reused.'],
  ['Te alejas y lo etiquetas para recargarlo','Back away and tag it for recharge','Correcto: queda fuera de servicio hasta recargarlo.','Correct: it stays out of service until recharged.']])]);
XP('u6',[
 MA('Clases de fuego','Une cada agente con las clases en que sirve.','Match each agent with the classes it serves.',[[['Agua almacenada a presión','Stored-pressure water'],['Solo clase A','Class A only']],[['CO₂','CO₂'],['Clases B y C','Classes B and C']],[['Polvo seco multipropósito','Multipurpose dry chemical'],['Clases A, B y C','Classes A, B and C']],[['Polvo seco de clase D','Class D dry powder'],['Metales combustibles','Combustible metals']]],'Cada agente se elige según la clase de fuego.','Each agent is chosen by fire class.'),
 Q('Clases de fuego','¿Qué agente sirve para fuegos de clases A, B y C?','Which agent works on class A, B and C fires?',1,[
  ['Agua a presión almacenada','Stored pressurized water','Solo sirve para clase A.','It works on class A only.'],
  ['Polvo químico seco multipropósito','Multipurpose dry chemical','Correcto: por eso es tan común.','Correct: that is why it is so common.'],
  ['Polvo seco de clase D','Class D dry powder','Es solo para metales.','It is for metals only.'],
  ['Extintor clase K de cocina','Kitchen class K extinguisher','Es para aceites de cocina.','It is for cooking oils.']]),
 Q('Clases de fuego','Se incendia una freidora con aceite. ¿Qué clase de extintor usas?','A fryer with oil catches fire. Which class of extinguisher do you use?',3,[
  ['Clase A','Class A','Es para combustibles ordinarios.','It is for ordinary combustibles.'],
  ['Clase C','Class C','Es para equipos energizados.','It is for energized equipment.'],
  ['Clase D','Class D','Es para metales combustibles.','It is for combustible metals.'],
  ['Clase K','Class K','Correcto: actúa por saponificación.','Correct: it works by saponification.']]),
 Q('Clases de fuego','¿Qué es la saponificación?','What is saponification?',0,[
  ['Formación de espuma jabonosa sobre el aceite','Formation of soapy foam over the oil','Correcto: elimina el oxígeno de la superficie.','Correct: it removes oxygen from the surface.'],
  ['El enfriamiento del aceite con agua pulverizada','Cooling the oil with water spray','No es el proceso.','That is not the process.'],
  ['La evaporación del aceite','Evaporation of the oil','No es el proceso.','That is not the process.'],
  ['La dilución del aceite en agua','Dilution of oil in water','No es el proceso.','That is not the process.']]),
 Q('Clases de fuego','Hay un fuego en sodio o titanio. ¿Qué clase es?','There is a sodium or titanium fire. What class is it?',2,[
  ['Clase A','Class A','Es para combustibles ordinarios.','It is for ordinary combustibles.'],
  ['Clase B','Class B','Es para líquidos y gases inflamables.','It is for flammable liquids and gases.'],
  ['Clase D','Class D','Correcto: son metales combustibles.','Correct: they are combustible metals.'],
  ['Clase K','Class K','Es para aceites de cocina.','It is for cooking oils.']]),
 Q('Clases de fuego','El número antes de la A en una clasificación 3-A indica...','The number before the A in a 3-A rating indicates...',1,[
  ['Cuántos minutos dura la descarga completa','How many minutes the full discharge lasts','No mide tiempo.','It does not measure time.'],
  ['Cuántas veces mayor es el fuego A que apaga','How many times larger a class A fire it puts out','Correcto: multiplica el potencial.','Correct: it multiplies the rating.'],
  ['Cuántas personas se necesitan para operarlo','How many people are needed to operate it','No mide personas.','It does not measure people.'],
  ['Cuántos metros alcanza el chorro','How many meters the stream reaches','No mide alcance.','It does not measure reach.']]),
 Q('Uso del extintor','¿Cómo debes barrer con el agente?','How should you sweep the agent?',0,[
  ['Lentamente de lado a lado sobre la base','Slowly from side to side over the base','Correcto: así cubres la base del fuego.','Correct: this covers the base of the fire.'],
  ['Hacia arriba sobre las llamas altas','Upward over the tall flames','Se apunta a la base.','You aim at the base.'],
  ['En círculos sobre el humo','In circles over the smoke','No es la técnica indicada.','It is not the stated technique.'],
  ['Sin moverlo, en un solo punto','Without moving, at one point','El barrido cubre toda la base.','The sweep covers the whole base.']]),
 Q('Uso del extintor','¿Qué preguntas debes responder antes de usar un extintor?','What must you settle before using an extinguisher?',3,[
  ['Cuánto cuesta recargarlo y quién paga','How much it costs to recharge and who pays','No es relevante.','It is not relevant.'],
  ['Si hay público mirando desde lejos','Whether people are watching from afar','No es relevante.','It is not relevant.'],
  ['El color y el tamaño del cilindro','The cylinder color and size','No es relevante.','It is not relevant.'],
  ['La clase de fuego y la ruta de evacuación','The fire class and the escape route','Correcto: así eliges el extintor y proteges tu salida.','Correct: this picks the extinguisher and protects your exit.']]),
 Q('Uso del extintor','¿Por qué no se toca la corneta del CO₂ tras descargar?','Why is the CO₂ horn not touched after discharge?',2,[
  ['Porque está muy fría y se pega','Because it is very cold and sticks','La razón dada es la carga estática.','The stated reason is static charge.'],
  ['Porque siempre está caliente','Because it is always hot','La razón dada es la carga estática.','The stated reason is static charge.'],
  ['Por la carga estática que acumula','Because of the static charge it builds','Correcto: puede causar una descarga eléctrica.','Correct: it can cause an electric shock.'],
  ['Para no mancharse','To avoid getting dirty','No es la razón.','That is not the reason.']])]);
