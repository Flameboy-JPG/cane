// Hey Cane page actions: download, piece buttons, custom colors + share codes.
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

  // ---- Make your own model: color per part, local save, share code ----
  const KEYS=['handle','battery','pisim','camera','sensors','lower','tip','accent'];
  const NAMES={handle:'Handle',battery:'Battery',pisim:'Pi + SIM',camera:'Camera',sensors:'Sensors',lower:'Lower shaft',tip:'Tip',accent:'Accent collars'};
  const DEFAULTS={handle:'#11141c',battery:'#11141c',pisim:'#11141c',camera:'#11141c',sensors:'#11141c',lower:'#11141c',tip:'#11141c',accent:'#e82632'};
  const PRESETS={
    flame:{handle:'#1a0b06',battery:'#2b1006',pisim:'#431407',camera:'#7c2d12',sensors:'#9a3412',lower:'#431407',tip:'#1a0b06',accent:'#ff6a00'},
    ocean:{handle:'#082f49',battery:'#0c4a6e',pisim:'#075985',camera:'#0369a1',sensors:'#0284c7',lower:'#075985',tip:'#082f49',accent:'#22d3ee'},
    galaxy:{handle:'#1e1b4b',battery:'#312e81',pisim:'#4c1d95',camera:'#6d28d9',sensors:'#7c3aed',lower:'#312e81',tip:'#1e1b4b',accent:'#f472b6'},
    gold:{handle:'#292524',battery:'#44403c',pisim:'#57534e',camera:'#78716c',sensors:'#57534e',lower:'#44403c',tip:'#292524',accent:'#f59e0b'},
    candy:{handle:'#831843',battery:'#9d174d',pisim:'#be185d',camera:'#db2777',sensors:'#ec4899',lower:'#be185d',tip:'#831843',accent:'#a3e635'}
  };
  const grid=document.getElementById('colorGrid'),inputs={};
  for(const key of KEYS){
    const row=document.createElement('label');row.className='color-row';
    row.innerHTML=`<span>${NAMES[key]}</span>`;
    const input=document.createElement('input');input.type='color';input.value=DEFAULTS[key];
    input.oninput=()=>applyColors(readInputs(),false);
    row.appendChild(input);grid.appendChild(row);inputs[key]=input;
  }
  function readInputs(){const o={};for(const k of KEYS)o[k]=inputs[k].value;return o;}
  function applyColors(colors,updateInputs=true){
    window.setCaneColors(colors);
    if(updateInputs)for(const k of KEYS)if(colors[k])inputs[k].value=colors[k];
  }
  function encodeColors(colors){
    const payload={c:KEYS.map(k=>colors[k]),n:document.getElementById('shareName').value.trim().slice(0,40),t:document.getElementById('shareNote').value.trim().slice(0,180)};
    const bin=unescape(encodeURIComponent(JSON.stringify(payload)));
    return 'hc2'+btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }
  function decodeColors(code){
    if(!code)return null;
    try{
      if(code.startsWith('hc2')){
        let b64=code.slice(3).replace(/-/g,'+').replace(/_/g,'/');
        while(b64.length%4)b64+='=';
        const payload=JSON.parse(decodeURIComponent(escape(atob(b64))));
        const o={};KEYS.forEach((k,i)=>o[k]=payload.c[i]);
        return {colors:o,name:payload.n||'',note:payload.t||''};
      }
      if(code.startsWith('hc1')){
        let b64=code.slice(3).replace(/-/g,'+').replace(/_/g,'/');
        while(b64.length%4)b64+='=';
        const bin=atob(b64);if(bin.length<24)return null;
        const o={};
        KEYS.forEach((k,i)=>{o[k]='#'+[0,1,2].map(j=>bin.charCodeAt(i*3+j).toString(16).padStart(2,'0')).join('');});
        return {colors:o,name:'',note:''};
      }
    }catch(e){return null;}
    return null;
  }
  // load order: share code in URL > saved local > defaults
  const urlCode=(location.hash||'').replace(/^#\/?/,'')||new URLSearchParams(location.search).get('c')||'';
  const fromUrl=decodeColors(urlCode);
  if(fromUrl){
    applyColors(fromUrl.colors);
    document.body.classList.add('shared-model');
    const banner=document.getElementById('sharedBanner');banner.hidden=false;
    document.getElementById('sharedTitle').textContent=fromUrl.name?fromUrl.name+"'s Hey Cane model":'Shared Hey Cane model';
    document.getElementById('sharedNote').textContent=fromUrl.note||'';
    document.getElementById('shareName').value=fromUrl.name;
    document.getElementById('shareNote').value=fromUrl.note;
    document.getElementById('shareOut').textContent='Loaded shared color scheme: '+urlCode;
    setTimeout(()=>document.getElementById('viewer').scrollIntoView(),50);
  }
  else{
    try{const saved=JSON.parse(localStorage.getItem('hey-cane-colors')||'null');if(saved)applyColors(saved);}catch(e){}
  }
  document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>applyColors(PRESETS[b.dataset.preset]));
  document.getElementById('saveColors').onclick=()=>{
    localStorage.setItem('hey-cane-colors',JSON.stringify(readInputs()));
    document.getElementById('shareOut').textContent='Saved on this device. It will load automatically next time.';
  };
  document.getElementById('resetColors').onclick=()=>{
    applyColors(DEFAULTS);localStorage.removeItem('hey-cane-colors');
    document.getElementById('shareOut').textContent='Reset to black + red.';
  };
  document.getElementById('shareColors').onclick=async()=>{
    const code=encodeColors(readInputs());
    const link=location.origin+'/cane/'+code;
    localStorage.setItem('hey-cane-colors',JSON.stringify(readInputs()));
    document.getElementById('shareOut').innerHTML='Your share link: <a href="'+link+'">'+link+'</a>';
    try{await navigator.clipboard.writeText(link);
      document.getElementById('shareOut').innerHTML+='<br>Copied! Send it to anyone — it opens your exact colors.';
    }catch(e){}
  };
})();
