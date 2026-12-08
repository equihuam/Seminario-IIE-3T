// P-ME-235. Execute inside the bound Artifact Session with its presentation.
export async function buildTeaSlide({presentation,input={}}) {
  if (!input.vignette && presentation.slides.items.length) throw Error('Se requiere una presentación vacía');
  const slide=input.slide??presentation.slides.add({width:1280,height:720});
  const scale=input.vignette?input.scale:1;
  const pos=(x,y,w,h)=>({left:input.vignette?input.x+(x-69.12)*scale:x,top:input.vignette?input.y+(y-192)*scale:y,width:w*scale,height:h*scale});
  if(!input.vignette)slide.background.fill='#F7F6F0';
  const C={ink:'#163B3D',muted:'#53686B',teal:'#087E86',edge:'#B7CDCA',card:'#E4EFEB'};
  const noLine={style:'solid',fill:'none',width:0};
  function shape(name,geometry,x,y,w,h,fill,line='none',lw=0){
    return slide.shapes.add({name,geometry,position:pos(x,y,w,h),fill,
      line:line==='none'?noLine:{style:'solid',fill:line,width:lw*scale}});
  }
  function text(name,str,x,y,w,h,size,color=C.ink,bold=false,align='left'){
    const s=shape(name,'textbox',x,y,w,h,'none');s.text=str;
    s.text.style={typeface:'Aptos',fontSize:`${input.vignette?Math.max(9,Math.round(size*scale*2)/2):size}pt`,color,bold,alignment:align,
      verticalAlignment:'middle',insets:0,wrap:'none'};return s;
  }
  function path(name,x,y,w,h,commands,fill='none',stroke=C.ink,lw=1.5){
    return slide.shapes.add({name,geometry:'custom',position:pos(x,y,w,h),fill,
      line:{style:'solid',fill:stroke,width:lw*scale},customPaths:[{width:w,height:h,commands}]});
  }
  const M=(x,y)=>({moveTo:{x,y}}), L=(x,y)=>({lineTo:{x,y}});
  const B=(x1,y1,x2,y2,x,y)=>({cubicBezTo:{x1,y1,x2,y2,x,y}});
  function cup(x,y,who){
    const prefix=`Cliente ${who} taza de té`;
    shape(prefix+' sombra','ellipse',x+1,y+49,66,9,'#B5CBC4');
    shape(prefix+' plato','ellipse',x,y+43,66,12,'#FFFDF6','#6E9E99',1.2);
    path(prefix+' asa',x+42,y+18,22,29,[M(1,2),B(24,-2,24,27,1,27),L(1,20),B(15,21,16,6,1,9),{close:{}}], '#B9DDDA','#087E86',1.6);
    path(prefix+' cerámica',x+7,y+15,43,34,[M(0,0),L(43,0),B(42,28,35,34,23,34),B(8,34,2,28,0,0),{close:{}}], '#A8D2CE','#087E86',1.6);
    path(prefix+' brillo',x+13,y+25,10,16,[M(0,0),B(0,8,2,13,7,16)],'none','#E8F2EA',2.3);
    shape(prefix+' borde','ellipse',x+6,y+10,45,15,'#FFFDF6','#087E86',1.5);
    shape(prefix+' infusión','ellipse',x+10,y+13,37,9,'#AD6D2E','#C99346',0.8);
    shape(prefix+' reflejo','ellipse',x+16,y+14,16,2.2,'#E8C482');
    for(let k=0;k<2;k++)path(prefix+` vapor ${k+1}`,x+20+k*13,y-8,7,15,[M(4,15),B(-2,10,10,7,3,0)],'none','#6C9D94',1.5);
  }
  function cookie(x,y,who){
    const prefix=`Cliente ${who} galleta`;
    shape(prefix+' sombra','ellipse',x-1,y+48,57,8,'#B5CBC4');
    const commands=[];const cx=27,cy=27;
    for(let i=0;i<32;i++){
      const a=-Math.PI/2+2*Math.PI*i/32,r=i%2?25.5:27;
      const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;
      commands.push(i?L(px,py):M(px,py));
    }
    commands.push({close:{}});
    path(prefix+' masa',x,y,54,54,commands,'#D8A05C','#9C622F',1.4);
    shape(prefix+' centro','ellipse',x+5,y+5,44,44,'#E8BA7D');
    const chips=[[16,12,6,5],[34,14,5,6],[24,26,7,5],[10,31,5,5],[35,36,6,6],[21,43,4,3]];
    for(const [i,[a,b,w,h]] of chips.entries())shape(prefix+` chocolate ${i+1}`,'ellipse',x+a-2,y+b-2,w,h,'#785036');
    for(const [i,[a,b]] of [[13,21],[27,10],[41,27],[17,38],[30,43],[7,26]].entries())shape(prefix+` poro ${i+1}`,'ellipse',x+a,y+b,1.8,1.8,'#C08D51');
  }
  if(!input.vignette){
  text('Section kicker','ACTIVIDAD EN PAPEL  2 MINUTOS',62.4,36.5,1133,28.8,12,C.teal,true);
  text('Title','Doce clientes, dos preferencias',62.4,81.6,1152,74,32,C.ink,true);
  }
  const tea=new Set([1,5,6,7,8,9,10,12]);const biscuits=new Set([1,2,5,8,12]);
  const data=[];
  for(let i=1;i<=12;i++){
    const cols=input.columns??6;
    const x=69.12+((i-1)%cols)*196.8,y=192+Math.floor((i-1)/cols)*129.6;
    const card=shape(`Recuadro cliente ${i}`,'roundRect',x,y,177.6,110.4,C.card,C.edge,1);
    card.borderRadius=9*scale;
    text(`Cliente ${i} etiqueta`,`Cliente ${i}`,x+11.52,y+7.6,153.6,25,13,C.ink,true);
    if(tea.has(i))cup(x+17,y+49,i);
    else text(`Cliente ${i} sin té`,'—',x+22,y+51,55,42,24,C.muted,false,'center');
    if(biscuits.has(i))cookie(x+103,y+47,i);
    else text(`Cliente ${i} sin galleta`,'—',x+103,y+51,55,42,24,C.muted,false,'center');
    data.push({cliente:i,te:tea.has(i),galleta:biscuits.has(i)});
  }
  if(input.vignette)return {clients:data};
  text('Legend','— = no pidió',1043,447,171,23,11,C.muted,false,'right');
  text('Question one','¿Qué proporción pidió té? ¿Galletas? ¿Ambos?',72,495,1152,45,24,C.ink,true);
  text('Question two','¿Galletas dado té? ¿Té dado galletas?',72,550,1152,43,23,C.ink,false);
  shape('Footer rule','line',62.4,667.2,1152,0,'none',C.edge,1);
  text('Source','Pearl y Mackenzie (2018), cap. 3, tabla 3.1 · datos ficticios adaptados',62.4,675,1100,23,10,C.muted);
  text('Page number','05',1152,674,62.4,24,11,C.muted,false,'right');
  const notes=[
    {runs:[{run:'Notas',style:{bold:true}}]},
    {bulletCharacter:'•',runs:['Cada recuadro es un cliente. Una taza representa que pidió té y una galleta representa que pidió galleta. El guion señala que no pidió ese producto.']},
    {bulletCharacter:'•',runs:['Conservar el tiempo de trabajo individual antes de poner en común. No anticipar las respuestas en pantalla.']},
    {bulletCharacter:'•',runs:['Comprobación: 12 clientes, 8 con té, 5 con galleta, 4 con ambos y 3 con ninguno. P(G|T)=4/8 y P(T|G)=4/5. Son datos ficticios de la actividad.']},
    {runs:[]},{runs:[]},
    {runs:[{run:'Fuentes',style:{bold:true}}]},
    {bulletCharacter:'•',runs:['Referencia: Introduccion_Bayes-v3.pptx, diapositiva 5, copia de Drive cotejada el 2026-12-07. Pearl y Mackenzie (2018), The Book of Why, capítulo 3, tabla 3.1, adaptación del seminario.']},
    {bulletCharacter:'•',runs:['Ilustraciones vectoriales originales asistidas por IA. Recuadros, rótulos, conteos y orden conservados. Propuesta gráfica independiente para incorporación manual.']}
  ];
  slide.speakerNotes.text=notes.map(p=>({...p,runs:p.runs?.map(r=>typeof r==='string'?{run:r,style:{typeface:'Aptos'}}:{...r,style:{...r.style,typeface:'Aptos'}})}));
  return {clients:data,slideCount:presentation.slides.items.length};
}
