// P-ME-236. Preserve slide 6 and append the editable 12-customer reference.
import {buildTeaSlide} from './propuesta-te-galletas.mjs';
export async function modifySlideSix(presentation){
  if(presentation.slides.items.length!==14)throw Error('Se esperaba la fuente v3 de 14 diapositivas');
  const ids=presentation.slides.items.map(s=>s.id);
  for(let i=0;i<ids.length;i++)if(i!==5)presentation.delete('sl/'+ids[i]);
  const slide=presentation.slides.items[0];
  await buildTeaSlide({presentation,input:{vignette:true,slide,x:938,y:196,scale:0.55,columns:3}});
  function text(name,content,x,y,w,h,pt,color,bold=false){
    const sh=slide.shapes.add({geometry:'textbox',name,position:{left:x,top:y,width:w,height:h},fill:'none',line:{style:'solid',fill:'none',width:0}});
    sh.text=content;sh.text.style={typeface:'Aptos',fontSize:`${pt}pt`,color,bold,insets:0,wrap:'none',verticalAlignment:'middle'};
  }
  text('Panel heading','Los 12 clientes',938,149,314,30,16,'#163B3D',true);
  text('Legend','— = no pidió',938,485,314,25,10,'#53686B');
  slide.speakerNotes.append('\nViñeta lateral P-ME-236: conserva los doce pedidos de la diapositiva 5. Identificar los ocho recuadros con taza y, dentro de ellos, los cuatro que también muestran galleta. Las ilustraciones son nativas y editables. Tabla y explicación originales preservadas.');
  return {slideCount:presentation.slides.items.length};
}
