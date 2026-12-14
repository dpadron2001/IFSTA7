// Extra-knowledge questions: general technical facts that may not appear in the chapters. Marked x:1 so the app labels them.
const XK=q=>{q.x=1;return q};
XP('u1',[
 XK(Q('Organización','¿Qué significan las siglas NFPA?','What does NFPA stand for?',2,[
  ['Administración Nacional de Prevención de Incendios','National Fire Prevention Administration','No es el nombre correcto.','That is not the right name.'],
  ['Agencia Nacional de Protección Civil','National Civil Protection Agency','No es el nombre correcto.','That is not the right name.'],
  ['Asociación Nacional de Protección contra Incendios','National Fire Protection Association','Correcto: emite las normas del servicio de bomberos.','Correct: it issues the fire service standards.'],
  ['Asociación Nacional de Prevención de Accidentes','National Accident Prevention Association','No es el nombre correcto.','That is not the right name.']])),
 XK(Q('Organización','¿Qué significan las siglas OSHA?','What does OSHA stand for?',0,[
  ['Administración de Seguridad y Salud Ocupacional','Occupational Safety and Health Administration','Correcto: regula la seguridad en el trabajo en EE. UU.','Correct: it regulates workplace safety in the U.S.'],
  ['Organización de Servicios de Salud y Atención','Organization of Health and Care Services','No es el nombre correcto.','That is not the right name.'],
  ['Oficina de Seguridad e Higiene en Obras','Office of Safety and Hygiene on Worksites','No es el nombre correcto.','That is not the right name.'],
  ['Administración de Seguros y Salud Ocupacional','Insurance and Occupational Health Administration','No es el nombre correcto.','That is not the right name.']])),
 XK(Q('Seguridad','¿Cuál es la principal causa de muertes de bomberos en servicio?','What is the leading cause of on-duty firefighter deaths?',1,[
  ['Los colapsos estructurales','Structural collapses','Son una causa importante, pero no la principal.','They are a major cause, but not the leading one.'],
  ['Los eventos cardíacos repentinos','Sudden cardiac events','Correcto: por eso importan la condición física y los exámenes médicos.','Correct: that is why fitness and medical exams matter.'],
  ['Las quemaduras','Burns','No es la causa principal.','It is not the leading cause.'],
  ['Las caídas de escaleras','Ladder falls','No es la causa principal.','It is not the leading cause.']])),
 XK(Q('Seguridad','Según NFPA 1710, ¿en cuánto tiempo debe llegar la primera unidad de extinción?','Under NFPA 1710, within what travel time should the first engine arrive?',3,[
  ['En 1 minuto de recorrido','1 minute of travel','Es demasiado corto.','That is too short.'],
  ['En 10 minutos de recorrido','10 minutes of travel','Es demasiado largo.','That is too long.'],
  ['En 8 minutos de recorrido','8 minutes of travel','Es más del tiempo establecido.','That is more than the set time.'],
  ['En 4 minutos de recorrido (240 s)','4 minutes of travel (240 s)','Correcto: es el objetivo para la primera unidad.','Correct: it is the target for the first unit.']])),
 XK(Q('Seguridad','¿Qué es un PAR en una escena?','What is a PAR on a scene?',2,[
  ['Un plan de acción de rescate para el equipo','A rescue action plan for the crew','No es el significado.','That is not the meaning.'],
  ['Un registro del aire restante de cada uno','A record of each person’s remaining air','No es el significado.','That is not the meaning.'],
  ['Un conteo del personal presente y a salvo','A count of the personnel present and safe','Correcto: es un informe de rendición de cuentas.','Correct: it is a personnel accountability report.'],
  ['Un parte de los equipos usados en la escena','A report of the equipment used on scene','No es el significado.','That is not the meaning.']])),
 XK(Q('Seguridad','¿Qué incluye una buena rehabilitación en la escena?','What does good rehabilitation at the scene include?',0,[
  ['Descanso, hidratación y monitoreo médico','Rest, hydration and medical monitoring','Correcto: ayuda a prevenir estrés térmico y fatiga.','Correct: it helps prevent heat stress and fatigue.'],
  ['Solo cambiar el EPP','Only changing PPE','Es insuficiente.','It is not enough.'],
  ['Continuar trabajando sin pausa','Working on without a break','Es lo contrario de la rehabilitación.','It is the opposite of rehabilitation.'],
  ['Solo tomar café','Only drinking coffee','No es una rehabilitación adecuada.','It is not proper rehabilitation.']]))]);
XP('u3',[
 XK(Q('Elementos y riesgos','¿Qué señal avisa de un posible colapso inminente?','Which sign warns of a possible imminent collapse?',1,[
  ['Humo claro y ligero saliendo del techo','Light, clear smoke leaving the roof','No es una señal de colapso.','It is not a collapse sign.'],
  ['Paredes abombadas o con grietas nuevas','Bulging walls or new cracks','Correcto: también sonidos o movimientos de la estructura.','Correct: also structural sounds or movement.'],
  ['Ventanas limpias y sin hollín por fuera','Clean windows with no soot outside','No es una señal de colapso.','It is not a collapse sign.'],
  ['Una alarma de humo sonando en el pasillo','A smoke alarm sounding in the hallway','No es una señal de colapso.','It is not a collapse sign.']])),
 XK(Q('Elementos y riesgos','¿A qué temperatura aproximada el acero estructural pierde gran parte de su resistencia?','At about what temperature does structural steel lose much of its strength?',2,[
  ['100 °C','100 °C','Es demasiado baja.','That is too low.'],
  ['200 °C','200 °C','Es demasiado baja.','That is too low.'],
  ['540 °C (1000 °F)','540 °C (1000 °F)','Correcto: por eso el acero sin protección es un riesgo.','Correct: that is why unprotected steel is a hazard.'],
  ['1500 °C','1500 °C','Pierde resistencia mucho antes.','It loses strength well before that.']])),
 XK(Q('Elementos y riesgos','¿Qué distancia se suele considerar como zona de colapso de una pared?','What distance is commonly used as the collapse zone of a wall?',3,[
  ['Medio metro','Half a meter','Es demasiado corta.','That is too short.'],
  ['La mitad de su altura','Half its height','Es demasiado corta.','That is too short.'],
  ['Solo su ancho','Only its width','No depende del ancho.','It does not depend on width.'],
  ['Al menos 1,5 veces su altura','At least 1.5 times its height','Correcto: así se evita quedar bajo una pared que cae.','Correct: this keeps you out from under a falling wall.']])),
 XK(Q('Elementos y riesgos','¿Qué riesgo hay si se aplica agua sobre concreto muy caliente?','What risk arises if water is applied to very hot concrete?',0,[
  ['Puede desprenderse en fragmentos (spalling)','It can spall off in fragments','Correcto: el concreto puede perder resistencia.','Correct: the concrete can lose strength.'],
  ['Se vuelve más resistente al calor del fuego','It becomes more heat resistant','No es lo que ocurre.','That is not what happens.'],
  ['Se vuelve transparente por el vapor','It turns transparent from the steam','No es lo que ocurre.','That is not what happens.'],
  ['No ocurre nada, el concreto es incombustible','Nothing happens, concrete is noncombustible','Puede dañarse.','It can be damaged.']])),
 XK(Q('Elementos y riesgos','¿Por qué es peligrosa la construcción tipo "balloon frame"?','Why is balloon-frame construction dangerous?',2,[
  ['Porque es de acero sin protección térmica alguna','Because it is steel with no thermal protection','Es de madera.','It is wood.'],
  ['Porque no tiene paredes exteriores ni interiores','Because it has no exterior or interior walls','Sí tiene paredes.','It does have walls.'],
  ['Porque sus huecos verticales propagan el fuego','Because its vertical voids spread fire','Correcto: el fuego sube por dentro de las paredes.','Correct: fire rises inside the walls.'],
  ['Porque es de concreto armado y sin madera','Because it is reinforced concrete with no wood','Es de madera.','It is wood.']]))]);
XP('u4',[
 XK(Q('Fuego básico','Al convertirse en vapor, el agua aumenta su volumen aproximadamente...','When it turns to steam, water expands by about...',1,[
  ['10 veces','10 times','Es mucho más.','It is much more.'],
  ['1700 veces','1700 times','Correcto: por eso el vapor puede ser peligroso en espacios cerrados.','Correct: that is why steam can be dangerous in closed spaces.'],
  ['100 veces','100 times','Es mucho más.','It is much more.'],
  ['No cambia','It does not change','Se expande mucho.','It expands a lot.']])),
 XK(Q('Comportamiento del fuego','¿A qué temperatura aproximada ocurre un flashover en la capa de gases?','At about what temperature does flashover occur in the gas layer?',2,[
  ['100 a 150 °C','100 to 150 °C','Es demasiado baja.','That is too low.'],
  ['200 a 250 °C','200 to 250 °C','Es demasiado baja.','That is too low.'],
  ['500 a 600 °C','500 to 600 °C','Correcto: cerca de 1000 a 1100 °F.','Correct: close to 1000 to 1100 °F.'],
  ['1500 a 2000 °C','1500 to 2000 °C','Es mucho más alta.','That is far higher.']])),
 XK(Q('Fuego básico','¿Qué es el punto de inflamación (flash point) de un líquido?','What is the flash point of a liquid?',0,[
  ['La temperatura mínima a la que libera vapor inflamable','The lowest temperature at which it gives off ignitable vapor','Correcto: más bajo significa más peligro.','Correct: lower means more hazard.'],
  ['La temperatura a la que hierve a presión normal','The temperature at which it boils at normal pressure','Eso es el punto de ebullición.','That is the boiling point.'],
  ['La temperatura a la que se congela a presión normal','The temperature at which it freezes at normal pressure','Eso es el punto de congelación.','That is the freezing point.'],
  ['La temperatura de autoignición del vapor mezclado','The autoignition temperature of the mixed vapor','Es otro valor, más alto.','It is a different, higher value.']])),
 XK(Q('Fuego básico','¿Qué indica el rango de inflamabilidad de un gas?','What does the flammable range of a gas indicate?',3,[
  ['La distancia máxima a la que arde la llama','The maximum distance the flame reaches','No es lo que mide.','That is not what it measures.'],
  ['La velocidad del viento necesaria para arder','The wind speed needed to burn','No es lo que mide.','That is not what it measures.'],
  ['Su peso en el aire en condiciones normales','Its weight in air under normal conditions','No es lo que mide.','That is not what it measures.'],
  ['Las concentraciones en aire en que arde','The concentrations in air in which it burns','Correcto: entre el límite inferior y el superior.','Correct: between the lower and upper limits.']])),
 XK(Q('Fuego básico','Un vapor con densidad mayor que 1 respecto al aire...','A vapor with density greater than 1 relative to air...',1,[
  ['Sube y se dispersa rápido por el techo del lugar','Rises and disperses fast through the ceiling of the place','Eso hacen los más ligeros que el aire.','That is what lighter-than-air gases do.'],
  ['Tiende a acumularse en zonas bajas, como sótanos','Tends to collect in low areas such as basements','Correcto: puede llegar lejos hasta una fuente de ignición.','Correct: it can travel far to an ignition source.'],
  ['Desaparece de inmediato al contacto con el aire','Vanishes at once on contact with air','No ocurre eso.','That does not happen.'],
  ['Se mantiene flotando en el techo de la habitación','Stays floating at the ceiling of the room','Eso hacen los más ligeros que el aire.','That is what lighter-than-air gases do.']])),
 XK(Q('Humo y gases','¿Cuál es la causa principal de muerte de las víctimas de un incendio?','What is the main cause of death for fire victims?',0,[
  ['La inhalación de humo y gases tóxicos','Inhalation of smoke and toxic gases','Correcto: no las quemaduras en la mayoría de los casos.','Correct: not burns in most cases.'],
  ['Las quemaduras en la piel y la cara','Burns to the skin and face','Es menos frecuente que la inhalación.','It is less frequent than inhalation.'],
  ['Los colapsos de techos y paredes','Collapses of roofs and walls','Es menos frecuente.','It is less frequent.'],
  ['Las explosiones de gas o de polvo','Gas or dust explosions','Es menos frecuente.','It is less frequent.']]))]);
XP('u5',[
 XK(Q('SCBA','¿Cuál es una presión común de los cilindros de SCBA de alta presión?','What is a common pressure for high-pressure SCBA cylinders?',3,[
  ['500 psi','500 psi','Es demasiado baja.','That is too low.'],
  ['1000 psi','1000 psi','Es demasiado baja.','That is too low.'],
  ['100 psi','100 psi','Es demasiado baja.','That is too low.'],
  ['4500 psi','4500 psi','Correcto: también hay cilindros de 2216 psi.','Correct: 2216 psi cylinders also exist.']])),
 XK(Q('SCBA','¿Cuáles son las duraciones nominales comunes de un cilindro de SCBA?','What are common rated durations of an SCBA cylinder?',1,[
  ['5 y 10 minutos','5 and 10 minutes','Son demasiado cortas.','They are too short.'],
  ['30, 45 y 60 minutos','30, 45 and 60 minutes','Correcto: pero el consumo real varía con el esfuerzo.','Correct: but actual use varies with effort.'],
  ['2 y 3 horas','2 and 3 hours','Son demasiado largas.','They are too long.'],
  ['90 y 120 minutos','90 and 120 minutes','Son demasiado largas.','They are too long.']])),
 XK(Q('SCBA','¿Cada cuánto se hace la prueba de ajuste de la pieza facial?','How often is the facepiece fit test done?',0,[
  ['Al menos una vez al año','At least once a year','Correcto: y cada vez que cambie la pieza facial.','Correct: and whenever the facepiece changes.'],
  ['Una sola vez en la carrera','Once in a career','Se repite periódicamente.','It is repeated periodically.'],
  ['Solo si se rompe','Only if it breaks','Se hace de forma periódica.','It is done periodically.'],
  ['Cada diez años','Every ten years','Es demasiado largo.','That is too long.']])),
 XK(Q('SCBA','¿Qué efecto tiene el vello facial entre el sello de la pieza facial y la piel?','What effect does facial hair between the facepiece seal and the skin have?',2,[
  ['Mejora el sello','It improves the seal','Lo empeora.','It makes it worse.'],
  ['No tiene efecto','No effect','Impide un sello adecuado.','It prevents a proper seal.'],
  ['Impide un sello adecuado','It prevents a proper seal','Correcto: por eso debe estar afeitada esa zona.','Correct: that is why the area must be shaved.'],
  ['Hace que dure más el cilindro','It makes the cylinder last longer','No es el efecto.','That is not the effect.']])),
 XK(Q('SCBA','¿Qué efecto tiene el esfuerzo físico intenso sobre el consumo de aire?','What effect does heavy physical effort have on air use?',1,[
  ['Lo reduce porque respiras más profundo','It lowers it because you breathe deeper','Lo aumenta.','It raises it.'],
  ['Lo aumenta y el cilindro dura menos','It raises it and the cylinder lasts less','Correcto: por eso se vigila el manómetro.','Correct: that is why you watch the gauge.'],
  ['No lo cambia, depende solo del cilindro','It does not change it, it depends only on the cylinder','Lo aumenta.','It raises it.'],
  ['Solo lo cambia cuando hace mucho frío','It changes it only when it is very cold','No depende de la estación.','It does not depend on season.']]))]);
XP('u6',[
 XK(Q('Uso del extintor','Según NFPA 10, ¿cada cuánto se inspecciona visualmente un extintor?','Under NFPA 10, how often is an extinguisher inspected visually?',2,[
  ['Cada 5 años','Every 5 years','Es demasiado espaciado.','That is too far apart.'],
  ['Cada año solamente','Only yearly','La inspección visual es más frecuente.','Visual inspection is more frequent.'],
  ['Cada mes','Monthly','Correcto: además del mantenimiento anual por personal calificado.','Correct: plus yearly maintenance by qualified personnel.'],
  ['Nunca, si no se usa','Never, if unused','Debe inspeccionarse aunque no se use.','It must be inspected even when unused.']])),
 XK(Q('Uso del extintor','¿Qué indica la aguja del manómetro en la zona verde?','What does the gauge needle in the green zone indicate?',1,[
  ['Que está vacío y debe recargarse ya','That it is empty and must be recharged now','Indica presión adecuada.','It indicates proper pressure.'],
  ['Que tiene la presión adecuada para operar','That it has proper pressure to operate','Correcto: fuera del verde se debe retirar.','Correct: outside the green it must be taken out.'],
  ['Que es un extintor especial de clase K','That it is a special class K extinguisher','No indica la clase.','It does not indicate class.'],
  ['Que caducó y debe retirarse del uso','That it expired and must be withdrawn from use','No indica caducidad.','It does not indicate expiry.']])),
 XK(Q('Uso del extintor','¿Qué significa RACE en seguridad contra incendios?','What does RACE mean in fire safety?',3,[
  ['Respirar, Aislar, Correr, Esperar o Escapar','Breathe, Isolate, Run, Wait or Escape','No es el significado.','That is not the meaning.'],
  ['Reportar, Apagar, Cerrar, Evacuar o Esperar','Report, Extinguish, Close, Evacuate or Wait','No es el significado.','That is not the meaning.'],
  ['Rescatar, Atacar, Cubrir, Entrar o Esperar','Rescue, Attack, Cover, Enter or Wait','No es el significado.','That is not the meaning.'],
  ['Rescatar, Alarma, Contener, Extinguir o Evacuar','Rescue, Alarm, Contain, Extinguish or Evacuate','Correcto: es una secuencia de acciones iniciales.','Correct: it is a sequence of first actions.']])),
 XK(Q('Uso del extintor','¿Cuándo no debes intentar apagar un fuego con un extintor?','When should you not try to put a fire out with an extinguisher?',0,[
  ['Cuando el fuego es grande y no tienes salida','When the fire is large and you have no exit','Correcto: se evacua y se llama a emergencias.','Correct: you evacuate and call emergency services.'],
  ['Cuando el fuego es muy pequeño y está contenido','When the fire is very small and contained','Es cuando un extintor es más útil.','That is when an extinguisher is most useful.'],
  ['Cuando tienes un extintor adecuado a la clase','When you have an extinguisher suited to the class','Entonces sí puedes intentarlo.','Then you can try.'],
  ['Cuando tienes una salida despejada detrás','When you have a clear exit behind you','Es una condición favorable.','It is a favorable condition.']])),
 XK(Q('Clases de fuego','¿Puede un extintor de agua presurizada apagar un fuego de gasolina?','Can a pressurized water extinguisher put out a gasoline fire?',1,[
  ['Sí, si se usa a presión alta sobre las llamas','Yes, at high pressure on the flames','El agua puede esparcir el combustible.','Water can spread the fuel.'],
  ['No, puede esparcir el combustible y el fuego','No, it can spread the fuel and the fire','Correcto: se usa un agente de clase B.','Correct: a class B agent is used.'],
  ['Sí, siempre que el chorro llegue a la base','Yes, as long as the stream reaches the base','No es el agente adecuado.','It is not the right agent.'],
  ['Solo si hace mucho frío en el lugar','Only if it is very cold at the place','No depende de la estación.','It does not depend on season.']]))]);
XP('u7',[
 XK(Q('Cuerdas','¿Qué efecto tiene un nudo en la resistencia de una cuerda?','What effect does a knot have on a rope’s strength?',0,[
  ['La reduce','It reduces it','Correcto: por eso se conoce la pérdida de cada nudo.','Correct: that is why each knot’s loss is known.'],
  ['La aumenta','It increases it','Siempre la reduce.','It always reduces it.'],
  ['No la cambia','It does not change it','Siempre la reduce.','It always reduces it.'],
  ['Depende del color','It depends on color','No depende del color.','It does not depend on color.']])),
 XK(Q('Cuerdas','¿Qué es una carga de impacto?','What is an impact load?',2,[
  ['Una carga aplicada despacio y de forma constante','A load applied slowly and steadily','Eso es una carga estática.','That is a static load.'],
  ['El peso de la cuerda por sí sola','The rope’s own weight','No es el significado.','That is not the meaning.'],
  ['Una fuerza súbita, como una caída, aplicada de golpe a la cuerda','A sudden force such as a fall applied abruptly to the rope','Correcto: puede dañar la cuerda sin verse.','Correct: it can damage the rope without showing.'],
  ['El peso de una persona sentada','The weight of a seated person','No es el significado.','That is not the meaning.']])),
 XK(Q('Nudos','¿Qué es una línea de viento (tag line)?','What is a tag line?',1,[
  ['La cuerda con que se amarra el camión','The rope used to tie the truck','No es el significado.','That is not the meaning.'],
  ['Una cuerda para guiar un objeto que se iza','A rope used to guide an object being hoisted','Correcto: evita que gire o golpee.','Correct: it keeps it from swinging or striking.'],
  ['La cuerda principal de seguridad de vida','The main life safety rope','No es el significado.','That is not the meaning.'],
  ['Un nudo de remate','A finishing knot','No es el significado.','That is not the meaning.']])),
 XK(Q('Cuerdas','¿Por qué no se debe pisar una cuerda?','Why should you not step on a rope?',3,[
  ['Porque se desanuda y pierde su forma original','Because it unties and loses its original shape','No es el motivo.','That is not the reason.'],
  ['Porque se enrolla sola y se enreda más','Because it coils itself and tangles more','No es el motivo.','That is not the reason.'],
  ['Porque cambia de color y se decolora','Because it changes color and fades','No es el motivo.','That is not the reason.'],
  ['Porque incrusta partículas que dañan las fibras','Because it grinds in particles that damage the fibers','Correcto: reduce su resistencia con el tiempo.','Correct: it reduces strength over time.']])),
 XK(Q('Cuerdas','¿Para qué sirve un protector de borde?','What is an edge protector for?',0,[
  ['Evitar que la cuerda se abrase en un borde','To keep the rope from abrading at an edge','Correcto: protege la cuerda y a quien depende de ella.','Correct: it protects the rope and whoever depends on it.'],
  ['Servir de ancla para el sistema de cuerdas','To serve as an anchor for the rope system','No es su función.','That is not its function.'],
  ['Cortar la cuerda al llegar al borde','To cut the rope at the edge','No es su función.','That is not its function.'],
  ['Medir la tensión de la cuerda en uso','To measure the tension of the rope in use','No es su función.','That is not its function.']]))]);
XP('u8',[
 XK(Q('Uso de escaleras','¿Qué capacidad de carga suele exigir NFPA 1931 a una escalera portátil de bomberos?','What load rating does NFPA 1931 commonly require of a fire service ground ladder?',2,[
  ['150 lb (68 kg)','150 lb (68 kg)','Es demasiado baja para una escalera de bomberos.','That is too low for a fire service ladder.'],
  ['300 lb (136 kg)','300 lb (136 kg)','Es demasiado baja para una escalera de bomberos.','That is too low for a fire service ladder.'],
  ['750 lb (340 kg)','750 lb (340 kg)','Correcto: es la carga nominal de servicio.','Correct: it is the duty-rated load.'],
  ['2000 lb (907 kg)','2000 lb (907 kg)','Es mucho más que el valor nominal.','It is far more than the rating.']])),
 XK(Q('Escaleras','¿De qué materiales se fabrican las escaleras portátiles?','What materials are ground ladders made of?',1,[
  ['Solo de plástico reforzado','Only reinforced plastic','No es un material estándar.','It is not a standard material.'],
  ['Aluminio, fibra de vidrio o madera','Aluminum, fiberglass or wood','Correcto: cada uno tiene ventajas y limitaciones.','Correct: each has advantages and limits.'],
  ['Solo de hierro fundido y acero','Only cast iron and steel','No es un material estándar.','It is not a standard material.'],
  ['Solo de cartón reforzado y resina','Only reinforced cardboard and resin','No es un material.','It is not a material.']])),
 XK(Q('Escaleras','¿Para qué sirve la etiqueta de sensor de calor de una escalera?','What is a ladder’s heat sensor label for?',0,[
  ['Cambia de aspecto con calor excesivo','It changes appearance with excessive heat','Correcto: indica que debe probarse o retirarse.','Correct: it signals it must be tested or removed.'],
  ['Indica la longitud de la escalera','It shows the ladder’s length','La longitud se marca aparte.','Length is marked separately.'],
  ['Indica la fecha de compra del equipo','It shows the equipment’s purchase date','No es su función.','That is not its function.'],
  ['Sirve para pegar el nombre del bombero','It is where the firefighter’s name goes','No es su función.','That is not its function.']])),
 XK(Q('Uso de escaleras','¿Cómo compruebas el ángulo correcto de la escalera sin instrumentos?','How do you check the correct ladder angle without instruments?',3,[
  ['Mirándola desde lejos con el casco puesto','Looking at it from afar with the helmet on','No es una comprobación fiable.','It is not a reliable check.'],
  ['Subiendo hasta la mitad y mirando abajo','Climbing halfway and looking down','No comprueba el ángulo.','It does not check the angle.'],
  ['Midiéndola con el casco y una cuerda corta','Measuring it with the helmet and a short rope','No es el método.','It is not the method.'],
  ['Pies en las zapatas y brazos extendidos al peldaño','Feet at the shoes and arms outstretched to the rung','Correcto: equivale aproximadamente a 75 grados.','Correct: it is roughly 75 degrees.']])),
 XK(Q('Uso de escaleras','¿Por qué no se usan escaleras de aluminio cerca de líneas eléctricas?','Why are aluminum ladders not used near power lines?',2,[
  ['Porque pesan mucho','Because they are heavy','No es el motivo.','That is not the reason.'],
  ['Porque se oxidan','Because they rust','No es el motivo.','That is not the reason.'],
  ['Porque conducen electricidad','Because they conduct electricity','Correcto: se prefieren las de fibra de vidrio.','Correct: fiberglass ones are preferred.'],
  ['Porque brillan demasiado','Because they glare too much','No es el motivo.','That is not the reason.']]))]);

Object.assign(SKEN,{'Herramientas':'Tools','Puertas y cerraduras':'Doors and locks','Búsqueda y rescate':'Search and rescue','Supervivencia':'Survival','Ventilación':'Ventilation','NFPA':'NFPA standards'});
