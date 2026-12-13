// Stage 1 expansion, part 2: units 3 and 4.
// ===== Unit 3: Building construction
XL('u3',0,[
 Q('Tipos de construcción','¿Qué se dice de los elementos estructurales de un edificio tipo I?','What is said about the structural members of a type I building?',2,[
  ['Aportan gran parte de la carga de combustible','They add much of the fuel load','En el tipo I no se suman a la carga de combustible.','In type I they do not add to the fuel load.'],
  ['Son de madera laminada de gran tamaño','They are large laminated timber','Eso es el tipo IV.','That is type IV.'],
  ['Resisten el fuego y no suman carga de combustible','They resist fire and add no fuel load','Correcto: por eso es la más resistente al colapso.','Correct: that is why it is the most collapse resistant.'],
  ['Quedan expuestos y sin protección','They are exposed and unprotected','Están protegidos para resistir el fuego.','They are protected to resist fire.']]),
 Q('Tipos de construcción','¿Qué ocurre con los espacios ocultos en la construcción tipo IV?','What about concealed spaces in type IV construction?',1,[
  ['Hay muchos huecos entre paredes y techos','There are many voids between walls and roofs','Está hecha de madera sólida o laminada sin espacios ocultos.','It is solid or laminated timber with no concealed spaces.'],
  ['No tiene espacios ocultos que propaguen el fuego','It has no concealed spaces to spread fire','Correcto: la madera es maciza.','Correct: the timber is solid.'],
  ['Los huecos se rellenan solo con yeso','Voids are filled only with drywall','No es la característica del tipo IV.','That is not a type IV feature.'],
  ['Los huecos son típicos de las cerchas ligeras','Voids typical of lightweight trusses','Eso es propio de otros tipos.','That belongs to other types.']]),
 Q('Tipos de construcción','Un edificio con fachada de ladrillo sobre un marco de madera parece tipo III. ¿Qué tipo es realmente?','A building with a brick face over a wood frame looks like type III. What type is it really?',3,[
  ['Tipo I','Type I','No es resistente al fuego.','It is not fire resistive.'],
  ['Tipo II','Type II','No es de materiales no combustibles.','It is not noncombustible.'],
  ['Tipo IV','Type IV','No es de madera pesada.','It is not heavy timber.'],
  ['Tipo V','Type V','Correcto: la chapa de ladrillo solo da la apariencia del tipo III.','Correct: the brick veneer only gives the look of type III.']]),
 Q('Tipos de construcción','En la construcción tipo III, ¿qué pasa con los espacios ocultos de techo y pared?','In type III construction, what about the concealed spaces in roofs and walls?',0,[
  ['Están poco protegidos y el fuego se extiende','They are poorly protected and fire spreads','Correcto: es un peligro típico de este tipo.','Correct: it is a typical hazard of this type.'],
  ['Están sellados con concreto en todo el edificio','They are sealed with concrete throughout the building','No es la característica del tipo III.','That is not a type III feature.'],
  ['Funcionan como aislante contra el fuego','They act as fire insulation','Favorecen la propagación.','They favor spread.'],
  ['No existen en este tipo de construcción','They do not exist in this type of construction','Sí existen y son un riesgo.','They do exist and are a risk.']])]);
XL('u3',1,[
 Q('Elementos y riesgos','¿Qué suelen rodear a los techos planos?','What commonly surrounds flat roofs?',1,[
  ['Cerchas de acero a la vista','Exposed steel trusses','No es lo que suele rodearlos.','It is not what commonly surrounds them.'],
  ['Paredes en parapeto','Parapet walls','Correcto: también pueden tener paredes cortafuego de separación.','Correct: they may also have separating fire walls.'],
  ['Canalones cerrados','Closed gutters','No es lo que suele rodearlos.','It is not what commonly surrounds them.'],
  ['Ganchos plegables','Folding hooks','Son de la escalera de techo.','Those belong to the roof ladder.']]),
 Q('Elementos y riesgos','Si falla la estructura de un sótano en llamas, ¿qué puede pasar?','If the structure of a burning basement fails, what can happen?',3,[
  ['Nada, porque el sótano está bajo tierra','Nothing, because it is underground','Los elementos del sótano sostienen el piso de arriba.','Basement members support the floor above.'],
  ['Solo se pierden objetos almacenados','Only stored items are lost','El colapso puede afectar el piso superior.','Collapse can affect the floor above.'],
  ['Las ventanas se abren solas','The windows open by themselves','No es el efecto descrito.','It is not the described effect.'],
  ['El piso de arriba puede colapsar','The floor above can collapse','Correcto: el piso y las paredes de carga lo soportan.','Correct: the floor and bearing walls hold it up.']]),
 Q('Elementos y riesgos','¿Qué tipos de escaleras de edificio existen?','What types of building stairs exist?',2,[
  ['Solo escaleras interiores de un edificio','Only interior stairs of a building','También existen las exteriores.','Exterior ones also exist.'],
  ['Solo escaleras de cuerda y de mano portátiles','Only portable rope and hand ladders','No son escaleras de edificio.','They are not building stairs.'],
  ['Protegidas, desprotegidas y exteriores','Protected, unprotected and exterior','Correcto: cambia la ruta de escape que ofrecen.','Correct: the escape route they offer changes.'],
  ['Solo las escaleras de emergencia del edificio','Only the building’s emergency stairs','Hay varios tipos.','There are several types.']]),
 Q('Elementos y riesgos','¿Cuáles son los estilos de techo menos comunes?','Which roof styles are the least common?',0,[
  ['Diente de sierra y mariposa','Sawtooth and butterfly','Correcto: los más comunes son los de dos y cuatro aguas.','Correct: the most common are gable and hip.'],
  ['A dos aguas y a cuatro aguas','Gable and hip','Son de los más comunes.','They are among the most common.'],
  ['Plano y a un agua','Flat and shed','Son comunes.','They are common.'],
  ['De cerchas de madera','Wood truss roofs','No es un estilo de techo.','It is not a roof style.']])]);
XP('u3',[
 Q('Tipos de construcción','¿Qué tipo corresponde a la construcción ordinaria?','Which type is ordinary construction?',1,[
  ['Tipo II','Type II','Es no combustible o de combustión limitada.','It is noncombustible or limited combustible.'],
  ['Tipo III','Type III','Correcto: es la construcción ordinaria.','Correct: it is ordinary construction.'],
  ['Tipo IV','Type IV','Es madera pesada.','It is heavy timber.'],
  ['Tipo V','Type V','Es de marco de madera.','It is wood frame.']]),
 Q('Tipos de construcción','¿Qué tipo corresponde a la madera pesada?','Which type is heavy timber?',2,[
  ['Tipo I','Type I','Es resistente al fuego.','It is fire resistive.'],
  ['Tipo III','Type III','Es construcción ordinaria.','It is ordinary construction.'],
  ['Tipo IV','Type IV','Correcto: usa madera sólida o laminada de gran tamaño.','Correct: it uses large solid or laminated timber.'],
  ['Tipo V','Type V','Es de marco de madera.','It is wood frame.']]),
 Q('Tipos de construcción','¿Qué tipo es no combustible o de combustión limitada?','Which type is noncombustible or limited combustible?',0,[
  ['Tipo II','Type II','Correcto: usa materiales más livianos que el tipo I.','Correct: it uses lighter materials than type I.'],
  ['Tipo I','Type I','Es resistente al fuego.','It is fire resistive.'],
  ['Tipo III','Type III','Es construcción ordinaria.','It is ordinary construction.'],
  ['Tipo V','Type V','Es de marco de madera.','It is wood frame.']]),
 Q('Elementos y riesgos','¿Hasta dónde llega una pared cortafuego?','How far does a fire wall extend?',3,[
  ['Solo hasta la altura del cielo raso','Only up to ceiling height','Va hasta y a través del techo.','It runs to and through the roof.'],
  ['Solo en los muros del sótano','Only in the basement walls','No se limita al sótano.','It is not limited to the basement.'],
  ['Solo en la fachada del edificio','Only on the building facade','No es una pared decorativa.','It is not a decorative wall.'],
  ['Desde los cimientos hasta el techo','From the foundation up to the roof','Correcto: así limita la propagación.','Correct: that is how it limits spread.']]),
 Q('Elementos y riesgos','¿Qué forma básica tiene una cercha?','What basic shape does a truss have?',0,[
  ['Triángulos','Triangles','Correcto: dan máxima capacidad de carga con poco material.','Correct: they give maximum load capacity with little material.'],
  ['Cuadrados','Squares','No es su forma base.','It is not their base shape.'],
  ['Círculos','Circles','No es su forma base.','It is not their base shape.'],
  ['Arcos','Arches','No es su forma base.','It is not their base shape.']]),
 Q('Elementos y riesgos','¿Qué ventaja busca el diseño de una cercha?','What advantage does a truss design seek?',2,[
  ['Resistir el fuego sin protección','Resist fire without protection','La forma da carga, no resistencia al fuego.','The shape gives load capacity, not fire resistance.'],
  ['Pesar más que una viga maciza','Weigh more than a solid beam','Busca usar menos material.','It seeks to use less material.'],
  ['Máxima carga con el menor material','Maximum load with the least material','Correcto: por eso es ligera.','Correct: that is why it is light.'],
  ['Evitar totalmente el colapso','Totally prevent collapse','Puede fallar en un incendio.','It can fail in a fire.']]),
 Q('Elementos y riesgos','¿Dónde se instalan los cortafuegos?','Where are fireblocks installed?',1,[
  ['Sobre la superficie exterior del techo','On the exterior surface of the roof','Se instalan en espacios huecos.','They go in hollow spaces.'],
  ['En espacios huecos para frenar el fuego','In hollow spaces to stop fire','Correcto: vertical y horizontalmente.','Correct: vertically and horizontally.'],
  ['En la fachada, como adorno','On the facade, as decoration','No es su función.','That is not their function.'],
  ['Solo en las puertas exteriores del edificio','Only on the building’s exterior doors','No es su función.','That is not their function.']]),
 Q('Elementos y riesgos','¿Qué incluye la carga muerta?','What does dead load include?',3,[
  ['El peso de las personas que evacuan','The weight of people evacuating','Eso es carga viva.','That is live load.'],
  ['El peso variable del contenido','The variable weight of contents','Eso no es permanente.','That is not permanent.'],
  ['Solo el viento sobre el techo','Only wind on the roof','El viento no es peso permanente.','Wind is not permanent weight.'],
  ['El peso permanente de la estructura','The permanent weight of the structure','Correcto: no cambia con el tiempo.','Correct: it does not change over time.']]),
 Q('Elementos y riesgos','¿Por qué un techo verde añade carga?','Why does a green roof add load?',0,[
  ['El suelo, las plantas y el drenaje suman peso','Soil, plants and drainage add weight','Correcto: es carga muerta adicional.','Correct: it is extra dead load.'],
  ['Porque las plantas arden más lento','Because plants burn slower','No explica el peso.','That does not explain weight.'],
  ['Porque reduce el viento','Because it cuts wind','No explica el peso.','That does not explain weight.'],
  ['Porque es siempre de acero','Because it is always steel','No es siempre de acero.','It is not always steel.']]),
 Q('Elementos y riesgos','¿Cómo se accede a los sótanos?','How are basements accessed?',2,[
  ['Siempre solo por escaleras exteriores del edificio','Always only by the building’s exterior stairs','No siempre.','Not always.'],
  ['Siempre por un ascensor del edificio','Always by an elevator in the building','No siempre.','Not always.'],
  ['Algunos solo por escaleras interiores, otros por ambas','Some only by interior stairs, others by both','Correcto: varía según el tipo de sótano.','Correct: it varies by basement type.'],
  ['Todos tienen puertas al nivel del suelo y rampa','All have ground-level doors and a ramp','No todos las tienen.','Not all have them.']]),
 Q('Tipos de construcción','¿Qué puede ser una construcción modular de acero?','What can a steel modular construction be?',1,[
  ['Un solo bloque de concreto armado macizo','A single solid block of reinforced concrete','No es el ejemplo del texto.','It is not the text’s example.'],
  ['Contenedores de acero apilados como módulos','Steel containers stacked as modules','Correcto: se apilan para formar el edificio.','Correct: they stack to form the building.'],
  ['Una cercha de madera de gran tamaño','A large wood truss','No es una construcción modular de acero.','It is not steel modular construction.'],
  ['Un edificio de madera pesada laminada','A laminated heavy timber building','Eso es el tipo IV.','That is type IV.']])]);
// ===== Unit 4: Fire dynamics
XL('u4',0,[
 Q('Fuego básico','La madera arde y deja ceniza y humo. ¿Qué tipo de cambio es?','Wood burns and leaves ash and smoke. What kind of change is it?',1,[
  ['Un cambio físico','A physical change','Un cambio físico no forma sustancias nuevas.','A physical change forms no new substances.'],
  ['Una reacción química','A chemical reaction','Correcto: forma nuevos compuestos y libera energía.','Correct: it forms new compounds and releases energy.'],
  ['Una evaporación','An evaporation','Evaporar es un cambio físico.','Evaporation is a physical change.'],
  ['Una condensación','A condensation','Condensar es un cambio físico.','Condensation is a physical change.']]),
 Q('Fuego básico','¿Cómo se producen los radicales libres en la combustión con llamas?','How are free radicals produced in flaming combustion?',0,[
  ['Cuando el calor rompe moléculas','When heat breaks molecules','Correcto: así se mantiene y propaga el fuego.','Correct: that is how fire sustains and spreads.'],
  ['Cuando el agua se evapora por el calor','When water evaporates from heat','No genera radicales libres.','It does not generate free radicals.'],
  ['Cuando baja la temperatura','When temperature drops','Se forman con el calor.','They form with heat.'],
  ['Cuando el oxígeno se agota','When oxygen runs out','Se forman durante la combustión.','They form during combustion.']]),
 Q('Fuego básico','¿Qué porcentaje de oxígeno contiene normalmente el aire?','What percentage of oxygen does air normally contain?',2,[
  ['16 %','16 %','Es menos que el aire normal.','It is less than normal air.'],
  ['19,5 %','19.5 %','Es el límite de deficiencia, no el aire normal.','It is the deficiency limit, not normal air.'],
  ['21 %','21 %','Correcto: más oxígeno baja la temperatura de ignición.','Correct: more oxygen lowers ignition temperature.'],
  ['25 %','25 %','Es más que el aire normal.','It is more than normal air.']]),
 MA('Fuego básico','Une cada tipo de combustible con su comportamiento.','Match each fuel type with its behavior.',[[['Gaseoso','Gas'],['Se mezcla fácilmente con el aire y arde rápido','Mixes easily with air and burns fast']],[['Líquido','Liquid'],['Requiere vaporización para arder','Needs vaporization to burn']],[['Sólido','Solid'],['Debe calentarse para liberar gases por pirólisis','Must be heated to release gases through pyrolysis']]],'El estado del combustible decide cómo llega a arder.','The fuel state decides how it comes to burn.')]);
XL('u4',1,[
 Q('Humo y gases','¿Cómo afecta el dióxido de carbono (CO₂) a las personas?','How does carbon dioxide (CO₂) affect people?',3,[
  ['Se une a la hemoglobina mejor que el oxígeno','It binds to hemoglobin better than oxygen','Eso describe al CO.','That describes CO.'],
  ['Impide que las células usen el oxígeno','It stops cells from using oxygen','Eso describe al HCN.','That describes HCN.'],
  ['Quema las vías respiratorias directamente','It directly burns the airways','No es su mecanismo principal.','It is not its main mechanism.'],
  ['Desplaza el oxígeno del aire','It displaces oxygen from the air','Correcto: reduce el oxígeno disponible.','Correct: it reduces available oxygen.']]),
 Q('Humo y gases','¿De qué está compuesto el humo?','What is smoke made of?',0,[
  ['Una mezcla de gases, vapor y partículas','A mix of gases, vapor and particles','Correcto: es producto de la combustión incompleta.','Correct: it is a product of incomplete combustion.'],
  ['Solo de vapor de agua y aire caliente','Only water vapor and hot air','Contiene gases tóxicos y partículas.','It contains toxic gases and particles.'],
  ['Solo de gases tóxicos invisibles','Only invisible toxic gases','También contiene vapor y partículas.','It also contains vapor and particles.'],
  ['Solo de partículas de ceniza y hollín','Only ash and soot particles','También contiene gases y vapor.','It also contains gases and vapor.']]),
 Q('Humo y gases','¿Por encima de qué concentración de oxígeno la atmósfera es enriquecida?','Above what oxygen concentration is an atmosphere enriched?',1,[
  ['21 %','21 %','Es la concentración normal.','It is the normal concentration.'],
  ['23,5 %','23.5 %','Correcto: aumenta el riesgo de ignición y propagación.','Correct: it raises ignition and spread risk.'],
  ['19,5 %','19.5 %','Es el límite de deficiencia.','It is the deficiency limit.'],
  ['25 %','25 %','El límite es 23,5 %.','The limit is 23.5 %.']]),
 Q('Humo y gases','¿Por qué el humo puede incendiarse o explotar?','Why can smoke ignite or explode?',2,[
  ['Porque contiene solo vapor de agua','Because it contains only water vapor','El humo contiene gases combustibles.','Smoke contains combustible gases.'],
  ['Porque es siempre frío','Because it is always cold','Suele estar caliente.','It is usually hot.'],
  ['Porque es combustible','Because it is combustible','Correcto: además de tóxico.','Correct: as well as toxic.'],
  ['Porque no contiene partículas','Because it contains no particles','Contiene partículas sólidas.','It contains solid particles.']])]);
XP('u4',[
 Q('Comportamiento del fuego','¿En qué etapa hay poca producción de calor y de humo?','In which stage is there little heat and smoke production?',0,[
  ['Incipiente','Incipient','Correcto: apenas comienza la combustión.','Correct: combustion has just started.'],
  ['Crecimiento','Growth','Aumenta la temperatura.','Temperature rises.'],
  ['Desarrollo pleno','Fully developed','La producción de calor es máxima.','Heat production is at its peak.'],
  ['Decaimiento','Decay','El calor disminuye por falta de combustible u oxígeno.','Heat falls from lack of fuel or oxygen.']]),
 Q('Comportamiento del fuego','¿En qué etapa aumenta la temperatura y la ventilación influye en el fuego?','In which stage does temperature rise and ventilation influence the fire?',1,[
  ['Incipiente','Incipient','Es la etapa inicial.','It is the initial stage.'],
  ['Crecimiento','Growth','Correcto: el fuego se expande.','Correct: the fire expands.'],
  ['Decaimiento','Decay','El calor baja.','Heat falls.'],
  ['Flashover','Flashover','Es una transición entre etapas.','It is a transition between stages.']]),
 Q('Comportamiento del fuego','¿Qué caracteriza la etapa de decaimiento?','What characterizes the decay stage?',3,[
  ['Combustión súbita generalizada del compartimento','Sudden generalized combustion of the compartment','Eso es el flashover.','That is flashover.'],
  ['Poca producción de calor y humo al inicio','Little heat and smoke production at the start','Eso es la etapa incipiente.','That is the incipient stage.'],
  ['La temperatura sube con rapidez en el techo','Temperature rises quickly at the ceiling','Eso ocurre en el crecimiento.','That happens in growth.'],
  ['Baja el oxígeno o el combustible y el calor','Oxygen or fuel and heat decrease','Correcto: el fuego se va apagando.','Correct: the fire dies down.']]),
 Q('Comportamiento del fuego','¿Cómo pueden los bomberos afectar el comportamiento del fuego?','How can firefighters affect fire behavior?',0,[
  ['Con ventilación, agua y entrada táctica','With ventilation, water and tactical entry','Correcto: pueden evitar o provocar flashover o backdraft.','Correct: they can prevent or cause flashover or backdraft.'],
  ['No pueden afectarlo de ninguna forma','They cannot affect it in any way','Sus acciones sí lo influyen.','Their actions do influence it.'],
  ['Solo con el equipo de protección','Only with protective equipment','El EPP no cambia el fuego.','PPE does not change the fire.'],
  ['Solo esperando a que se apague','Only by waiting for it to burn out','Las acciones tácticas influyen.','Tactical actions influence it.']]),
 Q('Comportamiento del fuego','¿Cómo influyen los espacios ocultos en un edificio durante un incendio?','How do concealed spaces in a building affect a fire?',2,[
  ['Frenan la propagación','They slow spread','Facilitan la propagación.','They make spread easier.'],
  ['No tienen efecto','They have no effect','Sí afectan al fuego.','They do affect fire.'],
  ['Facilitan la propagación','They make spread easier','Correcto: el fuego avanza sin verse.','Correct: fire travels unseen.'],
  ['Reducen el calor','They reduce heat','No es su efecto.','That is not their effect.']]),
 Q('Comportamiento del fuego','¿Qué efecto tienen las puertas, ventanas y los sistemas HVAC en un incendio?','What effect do doors, windows and HVAC systems have in a fire?',1,[
  ['Ninguno','None','Afectan la ventilación.','They affect ventilation.'],
  ['Afectan la ventilación','They affect ventilation','Correcto: cambian el aire disponible para el fuego.','Correct: they change the air available to the fire.'],
  ['Solo afectan el humo, no el fuego','They affect smoke only, not fire','El aire cambia el comportamiento del fuego.','Air changes fire behavior.'],
  ['Solo enfrían el incendio','They only cool the fire','No es su efecto.','That is not their effect.']]),
 Q('Comportamiento del fuego','¿Qué permiten los diseños abiertos de una edificación?','What do open building layouts allow?',3,[
  ['Frenar el avance del fuego','Slow the fire’s advance','Facilitan su expansión.','They help it expand.'],
  ['Evitar que el humo se acumule','Prevent smoke buildup','No lo evitan.','They do not avoid it.'],
  ['Reducir la ventilación del lugar','Reduce ventilation of the place','Suelen aumentar el aire disponible.','They often increase available air.'],
  ['Una rápida expansión del fuego','Rapid fire expansion','Correcto: hay menos barreras.','Correct: there are fewer barriers.']]),
 Q('Comportamiento del fuego','¿Qué sugiere el humo que pulsa por aberturas pequeñas?','What does smoke pulsing from small openings suggest?',2,[
  ['Que el fuego está por apagarse','That the fire is about to go out','Es un indicador de peligro.','It is a danger indicator.'],
  ['Que no hay peligro de explosión','That there is no explosion hazard','Puede indicar condiciones de backdraft.','It can indicate backdraft conditions.'],
  ['Condiciones posibles de backdraft','Possible backdraft conditions','Correcto: el fuego está limitado por la ventilación.','Correct: the fire is ventilation limited.'],
  ['Que se puede abrir la puerta sin riesgo','That the door can be opened safely','Abrir sin control es peligroso.','Opening without control is dangerous.']]),
 Q('Comportamiento del fuego','¿Qué es un rollover?','What is a rollover?',1,[
  ['La ignición súbita de todo el contenido del cuarto a la vez','Sudden ignition of the whole room’s contents at once','Eso es el flashover.','That is flashover.'],
  ['Gases calientes del techo que arden y propagan la llama','Hot ceiling gases that burn and spread flame','Correcto: puede preceder al flashover.','Correct: it can precede flashover.'],
  ['Una explosión por la entrada brusca de aire','An explosion from a sudden inrush of air','Eso es el backdraft.','That is backdraft.'],
  ['La caída del techo por falla de cerchas','A roof fall from truss failure','No es un rollover.','It is not a rollover.']]),
 Q('Fuego básico','¿Qué necesita la ignición pilotada?','What does piloted ignition need?',0,[
  ['Una fuente externa, como una chispa o llama','An outside source, like a spark or flame','Correcto: la autoignición no la necesita.','Correct: autoignition does not need one.'],
  ['Solo más oxígeno','Only more oxygen','No sustituye a la fuente de ignición.','It does not replace an ignition source.'],
  ['Una temperatura mayor que la de autoignición','A temperature above autoignition','Eso describe a la autoignición.','That describes autoignition.'],
  ['Ninguna fuente de calor','No heat source','Siempre hay una fuente externa.','There is always an outside source.']]),
 Q('Fuego básico','¿Qué elementos forman el triángulo del fuego?','What elements form the fire triangle?',3,[
  ['Combustible, calor y reacción en cadena','Fuel, heat and chain reaction','La reacción en cadena es el cuarto elemento del tetraedro.','The chain reaction is the tetrahedron’s fourth element.'],
  ['Oxígeno, agua y calor','Oxygen, water and heat','El agua no es un elemento del triángulo.','Water is not a triangle element.'],
  ['Combustible, agua y oxígeno','Fuel, water and oxygen','Falta el calor.','Heat is missing.'],
  ['Combustible, oxígeno y calor','Fuel, oxygen and heat','Correcto: son los tres del triángulo.','Correct: these are the triangle’s three.']]),
 Q('Fuego básico','¿Qué ocurre con la temperatura de ignición al aumentar el oxígeno?','What happens to ignition temperature as oxygen increases?',1,[
  ['Sube y el fuego se propaga más lento','It rises and fire spreads slower','Baja y el fuego se propaga más rápido.','It falls and fire spreads faster.'],
  ['Baja y el fuego se propaga más rápido','It falls and fire spreads faster','Correcto: por eso la atmósfera enriquecida es peligrosa.','Correct: that is why an enriched atmosphere is dangerous.'],
  ['No cambia con la concentración de oxígeno','It does not change with oxygen concentration','Sí cambia con el oxígeno.','It does change with oxygen.'],
  ['Se vuelve imposible de medir','It becomes impossible to measure','Sí puede medirse.','It can be measured.']]),
 Q('Fuego básico','¿Cuántos métodos de transferencia de calor hay?','How many heat transfer methods are there?',0,[
  ['Tres: conducción, convección y radiación','Three: conduction, convection and radiation','Correcto: cada uno actúa distinto.','Correct: each acts differently.'],
  ['Dos: conducción y radiación solamente','Two: conduction and radiation only','Falta la convección.','Convection is missing.'],
  ['Cuatro, incluyendo la pirólisis y el calor','Four, including pyrolysis and heat','La pirólisis no es transferencia de calor.','Pyrolysis is not heat transfer.'],
  ['Uno solo: la conducción por contacto','Only one: conduction by contact','Hay tres métodos.','There are three methods.']]),
 Q('Fuego básico','¿Qué combustible arde más rápido por mezclarse fácilmente con el aire?','Which fuel burns fastest because it mixes easily with air?',2,[
  ['El sólido','Solid','Debe calentarse para liberar gases.','It must be heated to release gases.'],
  ['El líquido','Liquid','Requiere vaporización.','It requires vaporization.'],
  ['El gaseoso','Gas','Correcto: no necesita cambiar de estado.','Correct: it does not need to change state.'],
  ['El metálico','Metal','No es un estado del combustible.','It is not a fuel state.']])]);
