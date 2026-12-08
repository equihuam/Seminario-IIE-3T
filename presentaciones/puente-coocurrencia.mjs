// P-ME-237. One-slide bridge between slides 8 and 9, without modifying v3.
export function buildBridge(presentation){
  const s=presentation.slides.add({width:1280,height:720});
  s.background.fill='#F7F6F0';
  const C={ink:'#163B3D',teal:'#087E86',muted:'#53686B',line:'#B7CDCA'};
  function shape(name,g,x,y,w,h,fill,stroke='none',lw=0){return s.shapes.add({name,geometry:g,position:{left:x,top:y,width:w,height:h},fill,line:{style:'solid',fill:stroke,width:lw}});}
  function text(name,t,x,y,w,h,pt,color=C.ink,bold=false,align='left'){
    const q=shape(name,'textbox',x,y,w,h,'none');q.text=t;
    q.text.style={typeface:'Aptos',fontSize:`${pt}pt`,color,bold,insets:0,alignment:align,verticalAlignment:'middle',wrap:'none'};return q;
  }
  text('Section kicker','COOCURRENCIA Y CONDICIONAMIENTO',62,35,1152,28,12,C.teal,true);
  text('Title','De la coocurrencia a la probabilidad condicional',62,89,1160,61,30,C.ink,true);
  text('Panel heading universe','El universo: 12 clientes',72,173,490,32,18,C.ink,true);
  shape('Universo de doce clientes','roundRect',72,218,488,305,'none',C.line,1.5);
  shape('Conjunto T pidieron té','ellipse',94,250,260,210,'#087E86/17',C.teal,1.6);
  shape('Conjunto G pidieron galletas','ellipse',262,250,260,210,'#D4A15E/25','#AC7638',1.6);
  text('Panel heading tea','Té (T)',116,226,150,27,16,C.teal,true);
  text('Panel heading biscuits','Galletas (G)',358,226,171,27,16,'#90602B',true);
  text('Solo té','4',157,329,62,52,30,C.ink,true,'center');
  text('Ambos té y galletas','4',289,329,62,52,30,C.ink,true,'center');
  text('Solo galletas','1',425,329,62,52,30,C.ink,true,'center');
  text('Ninguno','3 no pidieron ninguno',94,479,435,28,16,C.muted);
  text('Panel heading occurrence','Coocurrencia: pedir té y galletas',625,196,600,36,20,C.ink,true);
  text('Joint probability','P(T ∩ G) = 4 / 12',625,249,600,52,28,C.teal,true);
  text('Panel heading conditional','Al condicionar en té',625,343,600,37,20,C.ink,true);
  text('Conditional universe','Contamos solo los 8 clientes con té',625,388,600,34,17,C.muted);
  text('Conditional left','P(G | T) =',625,463,150,46,22,C.ink,true);
  text('Conditional numerator','P(T ∩ G)',785,442,122,40,21,C.ink,false,'center');
  shape('Fraction bar','line',785,486,122,0,'none',C.ink,1.5);
  text('Conditional denominator','P(T)',785,491,122,39,21,C.ink,false,'center');
  text('Numeric equality','=',918,463,32,46,22,C.ink,false,'center');
  text('Joint numeric numerator','4/12',963,442,80,40,23,C.ink,false,'center');
  shape('Numeric fraction bar','line',963,486,80,0,'none',C.ink,1.5);
  text('Tea numeric denominator','8/12',963,491,80,39,23,C.ink,false,'center');
  text('Conditional result','= 4/8 = 0.5',1059,463,192,46,21,C.teal,true);
  text('Joint identity','P(T ∩ G) = P(T) P(G | T) = P(G) P(T | G)',72,571,1138,49,25,C.ink,true);
  text('Universe explanation','La conjunta se refiere a los 12 clientes. Al condicionar en té, nos restringimos a 8.',72,631,1142,32,17,C.muted);
  text('Source','Datos ficticios adaptados de Pearl y Mackenzie (2018), cap. 3, tabla 3.1. Se requiere P(T) > 0.',62,682,1152,23,10,C.muted);
  s.speakerNotes.text=[
    {runs:[{run:'Notas',style:{bold:true,typeface:'Aptos'}}]},
    {bulletCharacter:'•',runs:[{run:'Después de la diapositiva 8, señalar los cuatro clientes de la intersección. Coocurrencia significa que ambos eventos se cumplen para el mismo cliente, sin implicar causalidad.',style:{typeface:'Aptos'}}]},
    {bulletCharacter:'•',runs:[{run:'Para un cliente elegido al azar entre los doce: P(T∩G)=4/12, P(T)=8/12 y P(G)=5/12. Al saber que pidió té, el denominador se restringe a ocho: P(G|T)=(4/12)/(8/12)=4/8=0.5. Cambia el universo de referencia, no los pedidos.',style:{typeface:'Aptos'}}]},
    {bulletCharacter:'•',runs:[{run:'La igualdad inferior expresa la regla del producto en dos direcciones. En la diapositiva 9 se despejará la condicional inversa para presentar la regla de Bayes. Pregunta de comprobación: ¿cuál sería el denominador al condicionar en galletas? Respuesta esperada: cinco.',style:{typeface:'Aptos'}}]},
    {runs:[]},{runs:[]},
    {runs:[{run:'Fuentes',style:{bold:true,typeface:'Aptos'}}]},
    {bulletCharacter:'•',runs:[{run:'Introduccion_Bayes-v3.pptx, diapositivas 5–9. Datos ficticios adaptados de Pearl y Mackenzie (2018), The Book of Why, capítulo 3, tabla 3.1. Propuesta gráfica asistida por IA, P-ME-237. Los círculos representan pertenencia, sus áreas no están dibujadas a escala.',style:{typeface:'Aptos'}}]}
  ];
  return s;
}
