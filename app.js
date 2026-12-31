// Hey Cane page actions. Download is rebuilt in the browser from embedded ZIP data.
(function(){
  if(window.HEY_CANE_IMAGES){
    document.getElementById('heroPreview').src=window.HEY_CANE_IMAGES.preview;
    document.getElementById('notesPreview').src=window.HEY_CANE_IMAGES.notes;
  }
  const box=document.getElementById('pieceButtons');
  for(const piece of window.HEY_CANE_PIECES){
    const b=document.createElement('button');
    b.textContent=piece.name;b.dataset.piece=piece.id;
    b.onclick=()=>{window.selectCanePiece(piece.id);document.getElementById('viewer').scrollIntoView({behavior:'smooth'});};
    box.appendChild(b);
  }
  function downloadZip(){
    const b64=window.HEY_CANE_ZIP_B64;
    if(!b64){alert('Download data is still loading. Try again in a second.');return;}
    const bin=atob(b64),bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    const blob=new Blob([bytes],{type:'application/zip'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);a.download='hey-cane-3d-model.zip';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }
  for(const id of ['downloadTop','downloadHero','downloadAssembly']){
    const el=document.getElementById(id);if(el)el.onclick=downloadZip;
  }
})();
