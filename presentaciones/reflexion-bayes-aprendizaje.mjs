// P-ME-239. Reflective interlude after slide 9, before the marble exercise.
export function buildReflection(presentation){
  const s=presentation.slides.add({width:1280,height:720});
  s.background.fill='#F7F6F0';
  const ink='#163B3D',teal='#087E86',muted='#53686B';
  function text(name,t,x,y,w,h,pt,color=ink,bold=false){
    const q=s.shapes.add({name,geometry:'textbox',position:{left:x,top:y,width:w,height:h},fill:'none',line:{style:'solid',fill:'none',width:0}});
    q.text=t;q.text.style={typeface:'Aptos',fontSize:`${pt}pt`,color,bold,insets:0,wrap:'none',verticalAlignment:'middle'};return q;
  }
  text('Section kicker','PAUSA PARA REFLEXIONAR',62,35,1152,28,12,teal,true);
  text('Title','¿En qué sentido Bayes expresa aprendizaje?',62,89,1152,61,32,ink,true);
  text('Subtitle','Elegimos un cliente al azar y todavía desconocemos su pedido',72,169,1136,38,20,muted);
  text('Panel heading prior','Antes de observar',92,256,455,36,21,ink,true);
  text('Prior probability','P(T) = 2/3',92,311,470,80,44,teal,true);
  text('Prior explanation','Nos basamos en los 8 de 12 que pidieron té',92,407,505,32,17,muted);
  text('Panel heading posterior','Después de observar galletas',721,256,500,36,21,ink,true);
  text('Posterior probability','P(T | G) = 4/5',721,311,505,80,40,teal,true);
  text('Posterior explanation','Ahora consideramos a quienes pidieron galletas',721,407,510,32,17,muted);
  s.shapes.add({name:'Paso de actualización al observar galletas',geometry:'rightArrow',position:{left:585,top:329,width:82,height:37},fill:'#AACBC5',line:{style:'solid',fill:'none',width:0}});
  text('Learning interpretation','Aprender, aquí, es actualizar probabilidades con evidencia',72,493,1136,47,26,ink,true);
  text('Reflection question','¿Qué observación nos haría cambiar de nuevo?',72,575,1136,42,24,teal,true);
  text('Scope','La actualización depende de las probabilidades previas y del modelo',72,641,1136,32,17,muted);
  text('Source','Ejemplo ficticio de té y galletas. T: pedir té. G: pedir galletas.',62,687,1152,20,10,muted);
  s.speakerNotes.text=[
    {runs:[{run:'Notas',style:{typeface:'Aptos',bold:true}}]},
    {bulletCharacter:'•',runs:[{run:'Objetivo: que el grupo explique en sus propias palabras qué cambia cuando se incorpora evidencia. Pausa sugerida de dos minutos después de la diapositiva 9 y antes del ejemplo de las bolsas.',style:{typeface:'Aptos'}}]},
    {bulletCharacter:'•',runs:[{run:'T se refiere a que el cliente seleccionado pidió té. Antes de conocer si pidió galletas, P(T)=8/12=2/3. Si observamos G, P(T|G)=4/5. Se actualiza nuestra incertidumbre sobre un pedido que ya ocurrió: la observación no causa el pedido ni modifica el historial.',style:{typeface:'Aptos'}}]},
    {bulletCharacter:'•',runs:[{run:'La regla combina la probabilidad previa de cada posibilidad con qué tan compatible es la evidencia con ella. Aquí P(G|T)=4/8 y P(G|no T)=1/4: observar galletas aporta más apoyo relativo a T. Bayes normaliza ese apoyo para obtener probabilidades posteriores.',style:{typeface:'Aptos'}}]},
    {bulletCharacter:'•',runs:[{run:'Pregunta de comprobación: ¿qué probabilidad asignaríamos a T si observáramos que no pidió galletas? Respuesta esperada: P(T|no G)=4/7. La evidencia puede aumentar o disminuir una probabilidad. Si no distingue posibilidades, puede no cambiarla. No prometer certeza ni mejora automática de la verdad del modelo.',style:{typeface:'Aptos'}}]},
    {bulletCharacter:'•',runs:[{run:'Aprendizaje se usa aquí en el sentido acotado de actualización de probabilidades a partir de evidencia, bajo los supuestos adoptados. Este ejemplo actualiza un evento desconocido, no estima todavía parámetros por observaciones repetidas. La validez del modelo requiere contrastes adicionales.',style:{typeface:'Aptos'}}]},
    {runs:[]},{runs:[]},
    {runs:[{run:'Fuentes',style:{typeface:'Aptos',bold:true}}]},
    {bulletCharacter:'•',runs:[{run:'Introduccion_Bayes-v3.pptx, diapositivas 5–9. Conteos ficticios adaptados de Pearl y Mackenzie (2018), The Book of Why, capítulo 3, tabla 3.1. Propuesta didáctica asistida por IA para revisión docente, P-ME-239.',style:{typeface:'Aptos'}}]}
  ];
  return s;
}
