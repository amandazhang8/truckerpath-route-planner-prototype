/* Prototype interactions — not part of the shipped page */
(function(){
  if(window.self!==window.top){document.addEventListener('DOMContentLoaded',function(){var b=document.querySelector('.rp-bar');if(b)b.style.display='none'})}
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  function appStore(){
    var ua=navigator.userAgent||'';
    if(/iPad|iPhone|iPod/.test(ua)) return 'https://apps.apple.com/us/app/trucker-path-truck-gps-fuel/id782746890';
    if(/Android/.test(ua)) return 'https://play.google.com/store/apps/details?id=com.sixdays.truckerpath';
    return 'https://truckerpath.com/trucker-path-app';
  }

  /* ---------- sample data (placeholder, not real) ---------- */
  var CATS=[
    {id:'truckstops',label:'Truck stops',short:'Truck stops',count:214,icon:'assets/locations/type-icons/truck-stops.svg'},
    {id:'parking',label:'Truck parking',short:'Parking',count:96,icon:'assets/locations/type-icons/truck-parking.svg'},
    {id:'diesel',label:'Diesel stations',short:'Diesel',count:143,icon:'assets/locations/type-icons/fuel-stops.svg'},
    {id:'rest',label:'Rest areas',short:'Rest areas',count:38,icon:'assets/locations/type-icons/rest-areas.svg'},
    {id:'hotels',label:'Hotels with truck parking',short:'Hotels',count:58,icon:'assets/locations/type-icons/hotels.svg'},
    {id:'walmart',label:'Walmarts with truck parking',short:'Walmart',count:22,icon:'assets/locations/type-icons/walmart-stores.svg'},
    {id:'repair',label:'Truck repair',short:'Repair',count:31,icon:'assets/locations/type-icons/repair-shops.svg'},
    {id:'tires',label:'Truck tires',short:'Tires',count:14,icon:'assets/locations/type-icons/tire-shops.svg'},
    {id:'wash',label:'Truck wash',short:'Wash',count:9,icon:'assets/locations/type-icons/truck-washes.svg'},
    {id:'weigh',label:'Weigh stations',short:'Weigh stations',count:12,icon:'assets/locations/type-icons/weigh-stations.svg'},
    {id:'scales',label:'Scales',short:'Scales',count:7,icon:'assets/locations/type-icons/truck-scales.svg'}
  ];
  /* Brand marks used on the live location cards. Type icon is the fallback. */
  var BRANDS=[
    [/love/i,'assets/locations/brand-icons/loves.svg'],
    [/pilot/i,'assets/locations/brand-icons/pilot.svg'],
    [/flying j/i,'assets/locations/brand-icons/flying_j.svg'],
    [/^ta\b/i,'assets/locations/brand-icons/ta.svg'],
    [/casey/i,'assets/locations/brand-icons/caseys.svg'],
    [/petro/i,'assets/locations/brand-icons/petro.svg']
  ];
  function placeIcon(cat,name){
    for(var i=0;i<BRANDS.length;i++) if(BRANDS[i][0].test(name)) return {src:BRANDS[i][1],brand:true};
    return {src:cat.icon,brand:false};
  }
  var ROWS={
    truckstops:[
      {n:'Love’s — Joliet, IL',m:'mi 65 · 0.8 mi off'},
      {n:'Pilot — Portage, IN',m:'mi 125 · on exit'},
      {n:'Pilot — Perrysburg, OH',m:'mi 175 · on exit'},
      {n:'Pilot — Clarion, PA',m:'mi 370 · 1.1 mi off',x:1},
      {n:'TA — Bloomsburg, PA',m:'mi 418 · on exit',x:1},
      {n:'Sunoco — Columbia, NJ',m:'mi 630 · 0.9 mi off',x:1}],
    parking:[
      {n:'Hampton Truck Stop — Elgin, IL',m:'mi 48 · on route'},
      {n:'Paid lot — Gary, IN',m:'mi 132 · 0.4 mi off'},
      {n:'Rest area — I-80 E, Joliet',m:'mi 68 · on route'},
      {n:'Secured yard — Toledo, OH',m:'mi 190 · 1.2 mi off',x:1},
      {n:'Travel Center lot — Bloomsburg, PA',m:'mi 420 · on exit',x:1}],
    diesel:[
      {n:'Thorntons — Rockford, IL',m:'mi 4 · 0.5 mi off'},
      {n:'Casey’s — Merrillville, IN',m:'mi 118 · on exit'},
      {n:'Love’s — Hubbard, OH',m:'mi 340 · 0.7 mi off'},
      {n:'Petro — Clarion, PA',m:'mi 372 · on site',x:1},
      {n:'Flying J — Bloomsburg, PA',m:'mi 419 · 0.3 mi off',x:1}],
    rest:[
      {n:'Rest area — I-39 S, south of Rockford',m:'mi 22 · on route'},
      {n:'Rest area — I-80 E, Joliet',m:'mi 70 · on route'},
      {n:'Rest area — I-80 E, eastern Ohio',m:'mi 360 · on route',x:1},
      {n:'Rest area — I-80 E, near Clarion',m:'mi 375 · on route',x:1}],
    hotels:[
      {n:'Red Roof — Joliet, IL',m:'mi 66 · 1.2 mi off'},
      {n:'Best Western — Hubbard, OH',m:'mi 342 · 2.0 mi off'},
      {n:'Hampton Inn — Bloomsburg, PA',m:'mi 416 · 1.5 mi off',x:1}],
    walmart:[
      {n:'Walmart — DeKalb, IL',m:'mi 30 · 1.1 mi off'},
      {n:'Walmart — Portage, IN',m:'mi 124 · 2.2 mi off'},
      {n:'Walmart — Bloomsburg, PA',m:'mi 412 · 1.6 mi off',x:1}],
    repair:[
      {n:'Speedco — Joliet, IL',m:'mi 63 · on exit'},
      {n:'Diesel Doctor — Toledo, OH',m:'mi 294 · 0.9 mi off'},
      {n:'TA Truck Service — Bloomsburg, PA',m:'mi 418 · on exit',x:1}],
    tires:[
      {n:'Love’s Tire Pass — Joliet, IL',m:'mi 65 · 0.7 mi off'},
      {n:'Bridgestone — Clarion, PA',m:'mi 374 · 1.3 mi off',x:1}],
    wash:[
      {n:'Blue Beacon — Joliet, IL',m:'mi 64 · 1.0 mi off'},
      {n:'Wash Guys — Bloomsburg, PA',m:'mi 422 · 0.8 mi off',x:1}],
    weigh:[
      {n:'Weigh station — I-80 E, mm 12 (Lansing, IL)',m:'mi 82'},
      {n:'Weigh station — Indiana Toll Road, mm 21',m:'mi 145'},
      {n:'Weigh station — I-80 E, Stroudsburg, PA',m:'mi 560',x:1}],
    scales:[
      {n:'Cat scale — Love’s, Joliet, IL',m:'mi 65 · on site'},
      {n:'Cat scale — Petro, Clarion, PA',m:'mi 372 · on site',x:1}]
  };
  var PINS={
    truckstops:[[214,262],[300,246],[560,212],[760,188],[905,158]],
    parking:[[176,252],[262,266],[430,228],[660,198]],
    diesel:[[118,222],[300,244],[618,202],[860,164],[940,152]],
    rest:[[140,236],[470,232],[820,172]],
    hotels:[[210,258],[640,200],[890,160]],
    walmart:[[126,228],[276,252],[872,166]],
    repair:[[196,256],[580,208],[866,162]],
    tires:[[218,258],[846,163]],
    wash:[[192,254],[882,158]],
    weigh:[[238,258],[322,244],[1005,122]],
    scales:[[300,246],[862,164]]
  };
  var RESTR=[
    {mi:58,where:'US-30, Joliet',h:"13'1\"",stop:1,t:'Won’t clear a standard rig'},
    {mi:85,where:'I-80, Gary, IN',h:"13'10\"",t:'Tight fit'},
    {mi:143,where:'I-80, east of Gary',h:"13'9\"",t:'Tight fit'},
    {mi:268,where:'I-80, west of Cleveland',h:"13'8\"",t:'Tight fit'},
    {mi:340,where:'I-80, eastern Ohio',h:"13'6\"",t:'At the limit'},
    {mi:512,where:'I-80, Stroudsburg, PA',h:"13'6\"",t:'At the limit'}
  ];
  var CAMS=[
    {mi:65,w:'I-80 · Joliet, IL',g:1},
    {mi:125,w:'I-80 · Gary, IN',g:1},
    {mi:183,w:'I-80 · Toledo, OH'},
    {mi:290,w:'I-80 · Cleveland, OH'},
    {mi:370,w:'I-80 · Clarion, PA'},
    {mi:415,w:'I-80 mm 242 · Bloomsburg, PA',g:1},
    {mi:560,w:'I-80 · Stroudsburg, PA'},
    {mi:850,w:'I-80 · Fort Lee, NJ'}
  ];

  /* ---------- state ---------- */
  var role='guest', curCat='all', placePage=0, PLACE_PAGE=4;
  var pendingSave=null;
  function savedBag(){
    var empty={places:[],cameras:[],routes:[]};
    try{
      var bag=JSON.parse(localStorage.getItem('tp-saved')||'');
      if(!bag||typeof bag!=='object') return empty;
      empty.places=bag.places||[];
      empty.cameras=bag.cameras||[];
      empty.routes=bag.routes||[];
    }catch(e){}
    return empty;
  }
  function rememberSave(item){
    var bag=savedBag();
    var key=item.kind==='place'?'places':item.kind==='route'?'routes':'cameras';
    if(!bag[key].some(function(x){return x.name===item.name})) bag[key].unshift({name:item.name, road:item.road||''});
    try{localStorage.setItem('tp-saved', JSON.stringify(bag))}catch(e){}
  }
  var BOOKMARK='<svg class="tp-site-icon tp-site-icon_bookmark tp-site-icon_size-sm tp-site-icon_source-material-symbols tp-site-icon_style-sharp tp-site-button__bookmark tp-site-button__bookmark_off" viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="M200-120v-720h560v720L480-240 200-120Zm80-122 200-86 200 86v-518H280v518Zm0-518h400-400Z"/></svg><svg class="tp-site-icon tp-site-icon_bookmark-filled tp-site-icon_size-sm tp-site-icon_source-material-symbols tp-site-icon_style-filled tp-site-button__bookmark tp-site-button__bookmark_on" viewBox="0 -960 960 960" aria-hidden="true" focusable="false"><path d="M200-120v-640q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v640L480-240 200-120Z"/></svg>';
  var SAVE_CLASS='tp-site-button tp-site-button_component tp-site-button_size-compact tp-site-button_variant-secondary tp-site-button_surface-light tp-site-button_icon-only tpl-save';
  function savedKey(kind){return kind==='place'?'places':kind==='route'?'routes':'cameras'}
  function isSaved(kind, name){
    return savedBag()[savedKey(kind)].some(function(x){return x.name===name});
  }
  function saveThing(item, btn){
    if(role==='guest'){pendingSave=item; openWall(item.kind==='place'?'saveplace':'savecam', true); return}
    var bag=savedBag();
    var key=savedKey(item.kind);
    var on=btn&&btn.getAttribute('aria-pressed')==='true';
    if(on){
      bag[key]=bag[key].filter(function(x){return x.name!==item.name});
      try{localStorage.setItem('tp-saved', JSON.stringify(bag))}catch(e){}
      btn.setAttribute('aria-pressed','false');
      if(btn.querySelector('span')) btn.querySelector('span').textContent='Save '+item.name;
      return;
    }
    rememberSave(item);
    if(btn){
      btn.setAttribute('aria-pressed','true');
      if(btn.querySelector('span')) btn.querySelector('span').textContent='Remove '+item.name+' from Saved';
    }
  }
  function setRole(r){
    role=r; document.body.setAttribute('data-role',r);
    try{localStorage.setItem('rp-role', r)}catch(e){}
    if(window.tpPaintAccount) window.tpPaintAccount();
    $$('.rp-bar .seg[data-seg=role] button').forEach(function(b){b.classList.toggle('on',b.dataset.v===r)});
    renderPlaces(); renderRoads(); renderRestr(); renderToll(); renderRoutes(); paintPitch();
  }
  function renderRoutes(){
    var member=role==='member';
    $$('.rp-opt-locked .mem').forEach(function(el){el.textContent=member?'In the app':'Members only'});
    var note=$('#rp-route-member');
    if(note) note.hidden=!member;
  }
  function renderRestr(){
    var host=$('#rp-restr-rows'), lock=$('#rp-restr-lock'), guest=role==='guest';
    var moreL=$('#rp-restr-more-l');
    if(host){
      host.innerHTML='';
      RESTR.forEach(function(r,i){
        if(guest&&i>=3) return;
        var cover=guest&&i>0;
        var row=document.createElement(cover?'button':'div');
        if(cover) row.type='button';
        row.className='rp-restr-row'+(r.stop?' rp-stop':'')+(cover?' rp-restr-row--cover':'');
        row.innerHTML='<img src="assets/planner/height.svg" alt=""><div><h4>'+r.t+'</h4><p>'+r.mi+' mi · '+r.where+'</p></div><div class="rp-right"><b'+(cover?' class="rp-cover" aria-hidden="true">00\'0"':' >'+r.h)+'</b><span class="rp-tight">'+(r.stop?'Stops you':'Tight fit')+'</span></div>';
        if(cover) row.addEventListener('click',function(){openWall('signup')});
        host.appendChild(row);
      });
    }
    if(lock){
      lock.hidden=!guest;
      if(guest) lock.textContent='See all '+RESTR.length+' clearances';
    }
    var moreN=$('#rp-restr-more-n');
    if(moreN) moreN.textContent=String(RESTR.length);
    if(moreL) moreL.textContent='clearances on this route';
    buildRestrLayer();
  }
  function renderToll(){
    var wall=$('#rp-toll-wall'), memberBox=$('#rp-toll-member'), member=role==='member';
    if(wall) wall.hidden=false;
    if(memberBox) memberBox.hidden=true;
    var h=wall&&wall.querySelector('h3');
    var p=wall&&wall.querySelector('.rp-along-sub');
    if(h) h.textContent='See What This Run Costs in Tolls';
    if(p) p.textContent='The toll for this run, by transponder, cash, or video. Also a route around the booths, and the time and miles that route adds.';
    var btn=$('#rp-toll-see');
    if(btn) btn.textContent=member?'Check your toll in the app':'See the tolls';
    buildTollLayer();
  }

  /* ---------- map pins ---------- */
  var SVGNS='http://www.w3.org/2000/svg';
  function pin(parent,cat,x,y,mode,label){
    var g=document.createElementNS(SVGNS,'g');
    g.setAttribute('class','rp-pin'); g.setAttribute('data-cat',cat);
    if(mode==='paid'){
      var p=document.createElementNS(SVGNS,'path');
      p.setAttribute('d','M'+(x-16)+','+y+' a16,16 0 1,1 32,0 c0,11 -16,26 -16,26 c0,0 -16,-15 -16,-26 z');
      p.setAttribute('fill','#1688ca'); p.setAttribute('stroke','#fff'); p.setAttribute('stroke-width','2.5');
      var c=document.createElementNS(SVGNS,'circle');
      c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r','7');c.setAttribute('fill','#fff');
      g.appendChild(p);g.appendChild(c);
    }else if(mode==='free'){
      var ring=document.createElementNS(SVGNS,'circle');
      ring.setAttribute('cx',x);ring.setAttribute('cy',y);ring.setAttribute('r','8.5');
      ring.setAttribute('fill','none');ring.setAttribute('stroke','#1688ca');ring.setAttribute('opacity','.3');
      var d=document.createElementNS(SVGNS,'circle');
      d.setAttribute('cx',x);d.setAttribute('cy',y);d.setAttribute('r','5');
      d.setAttribute('fill','#1688ca');d.setAttribute('opacity','.55');
      g.appendChild(ring);g.appendChild(d);
    }else{
      var h=document.createElementNS(SVGNS,'circle');
      h.setAttribute('cx',x);h.setAttribute('cy',y);h.setAttribute('r','3.5');
      h.setAttribute('fill','#fff');h.setAttribute('stroke','#babfc4');h.setAttribute('stroke-width','1.5');
      g.appendChild(h);
    }
    var tip=$('#rp-tip');
    g.addEventListener('mouseenter',function(){tip.textContent=label;tip.style.left=x+'px';tip.style.top=(y-18)+'px';tip.classList.add('on')});
    g.addEventListener('mouseleave',function(){tip.classList.remove('on')});
    g.addEventListener('click',function(){setChip(cat);var sec=$('#rp-places-card');if(sec)sec.scrollIntoView({behavior:'smooth',block:'start'})});
    parent.appendChild(g);
  }
  function alertTri(parent,x,y){
    var g=document.createElementNS(SVGNS,'g');
    var p=document.createElementNS(SVGNS,'path');
    p.setAttribute('d','M'+x+','+(y-10)+' L'+(x+10)+','+(y+8)+' L'+(x-10)+','+(y+8)+' Z');
    p.setAttribute('fill','#eb5200');p.setAttribute('stroke','#fff');p.setAttribute('stroke-width','2');
    var t=document.createElementNS(SVGNS,'text');
    t.setAttribute('x',x);t.setAttribute('y',y+6);t.setAttribute('text-anchor','middle');
    t.setAttribute('font-family','Poppins');t.setAttribute('font-size','9');t.setAttribute('font-weight','700');t.setAttribute('fill','#fff');
    t.textContent='!';
    g.appendChild(p);g.appendChild(t);parent.appendChild(g);
  }
  function renderMap(){
    var layer=$('#rp-pins'); if(!layer) return;
    layer.innerHTML='';
    CATS.forEach(function(c){
      (PINS[c.id]||[]).forEach(function(pt,i){
        var mode=(i<3)?'free':'locked';
        var row=(ROWS[c.id]||[])[i]||{n:c.label};
        pin(layer,c.id,pt[0],pt[1],(c.id==='truckstops'&&i===0)?'paid':mode,row.n);
      });
    });
    alertTri(layer,905,150);
    if(role!=='guest'){alertTri(layer,300,240);alertTri(layer,430,222);}
  }

  /* ---------- places list ---------- */
  function catById(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i];return null}
  function placePool(){
    var out=[];
    CATS.forEach(function(c){
      if(curCat!=='all'&&curCat!==c.id) return;
      (ROWS[c.id]||[]).forEach(function(r){out.push({c:c,r:r})});
    });
    return out;
  }
  function placesNow(){
    var all=placePool();
    return {all:all, shown:role==='guest'?all.slice(0,3):all};
  }
  function renderPlaces(){
    var host=$('#rp-list'); if(!host) return;
    var pack=placesNow();
    var all=pack.all;
    var pool=pack.shown;
    if(role==='guest') placePage=0;
    var pages=Math.max(1,Math.ceil(pool.length/PLACE_PAGE));
    if(placePage>pages-1) placePage=pages-1;
    if(placePage<0) placePage=0;
    var slice=pool.slice(placePage*PLACE_PAGE,(placePage+1)*PLACE_PAGE);
    host.innerHTML='';
    var sec=document.createElement('div');
    sec.className='rp-sec';
    slice.forEach(function(item,i){
      var ic=placeIcon(item.c,item.r.n);
      var cover=role==='guest'&&i>0;
      var d=document.createElement('div');
      d.className='tpl-nearby-card'+(cover?' rp-card-cover':'');
      var addr=cover?'<span class="rp-cover" aria-hidden="true">mi 000 · on the exit</span>':'<span class="tpl-nearby-card__address">'+item.r.m+'</span>';
      d.innerHTML='<span class="tpl-nearby-card__icon'+(ic.brand?' tpl-nearby-card__icon--brand':'')+'"><img src="'+ic.src+'" alt=""></span><span class="tpl-nearby-card__copy"><span class="tpl-nearby-card__name">'+item.r.n+'</span>'+addr+'</span>';
      var save=document.createElement('button');
      save.type='button';
      save.className=SAVE_CLASS+' rp-place-save';
      save.setAttribute('aria-pressed', isSaved('place', item.r.n)?'true':'false');
      save.innerHTML=BOOKMARK+'<span>'+(isSaved('place', item.r.n)?'Remove '+item.r.n+' from Saved':'Save '+item.r.n)+'</span>';
      save.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();saveThing({kind:'place',name:item.r.n,road:''}, save)});
      d.appendChild(save);
      var actions=document.createElement('div');
      actions.className='rp-place-actions';
      ['Check','Call'].forEach(function(label){
        var b=document.createElement('button');
        b.type='button';
        b.className=label==='Check'?'rp-btn-check':'rp-btn-call';
        b.textContent=label;
        b.addEventListener('click',function(e){
          e.preventDefault();
          e.stopPropagation();
          window.location.href=appStore();
        });
        actions.appendChild(b);
      });
      d.appendChild(actions);
      d.addEventListener('click',function(e){if(e.target.closest('.rp-place-save,.rp-place-actions'))return; e.preventDefault(); if(cover) openWall('signup')});
      sec.appendChild(d);
    });
    host.appendChild(sec);
    var pager=$('#rp-pager');
    if(pager){
      var from=pool.length?placePage*PLACE_PAGE+1:0;
      var to=Math.min(pool.length,(placePage+1)*PLACE_PAGE);
      var n=pager.querySelector('.rp-pager-n');
      if(n) n.textContent=from+'–'+to+' of '+pool.length;
      var prev=$('#rp-page-prev'), next=$('#rp-page-next');
      if(prev) prev.disabled=placePage<=0;
      if(next) next.disabled=placePage>=pages-1;
      pager.hidden=role==='guest'||pool.length<=PLACE_PAGE;
    }
    var lead=$('#rp-places-lead');
    var cat=catById(curCat);
    var name=curCat==='all'?'places':((cat&&(cat.short||cat.label))||'places').toLowerCase();
    var total=all.length;
    if(lead){
      if(role==='guest'&&pool.length<total) lead.textContent=pool.length+' of '+total+' '+name+' on this route.';
      else lead.textContent=total+' '+name+' on this route.';
    }
    var plock=$('#rp-places-lock');
    var pnote=$('#rp-places-lock-note');
    var showPlaceLock=role==='guest'&&pool.length<total;
    if(plock){
      plock.hidden=!showPlaceLock;
      if(showPlaceLock) plock.textContent='See all '+total+' '+name;
    }
    if(pnote) pnote.hidden=true;
    applyFilter(curCat);
    paintFilterButtons();
    buildPlaceLayer();
  }
  function driveTotal(id){
    if(id==='all'){
      var n=0;
      CATS.forEach(function(c){n+=(ROWS[c.id]||[]).length});
      return n;
    }
    return (ROWS[id]||[]).length;
  }
  function filterShort(id){
    if(id==='all') return 'All places';
    var c=catById(id);
    return c?(c.short||c.label):'Places';
  }
  function paintFilterButtons(){
    var label=filterShort(curCat), n=String(driveTotal(curCat));
    var icon=curCat==='all'?'':((catById(curCat)||{}).icon||'');
    $$('.rp-placefilter,.rp-mapfilter').forEach(function(root){
      var lab=root.querySelector('.rp-ff-label');
      var num=root.querySelector('.rp-ff-n');
      var img=root.querySelector('.rp-ff-ico');
      if(lab) lab.textContent=label;
      if(num) num.textContent=n;
      if(img){img.hidden=!icon; if(icon) img.src=icon}
      root.querySelectorAll('.rp-ff-item').forEach(function(b){b.classList.toggle('on',b.dataset.cat===curCat)});
    });
  }
  function closeFilters(){
    $$('.rp-ff-menu').forEach(function(m){m.hidden=true});
    $$('.rp-ff-btn').forEach(function(b){b.setAttribute('aria-expanded','false')});
  }
  function buildFilterMenus(){
    var items=[{id:'all',short:'All places',icon:''}].concat(CATS);
    $$('.rp-ff-menu').forEach(function(menu){
      menu.innerHTML='';
      items.forEach(function(c){
        var b=document.createElement('button');
        b.type='button';
        b.className='rp-ff-item';
        b.dataset.cat=c.id;
        b.innerHTML=(c.icon?'<img src="'+c.icon+'" alt="">':'<i aria-hidden="true"></i>')+'<span>'+(c.short||c.label)+'</span><b>'+driveTotal(c.id)+'</b>';
        b.addEventListener('click',function(e){e.stopPropagation();setChip(c.id);closeFilters()});
        menu.appendChild(b);
      });
    });
  }

  /* ---------- roads list ---------- */
  function renderRoads(){
    var host=$('#rp-cams'); if(!host) return;
    var guest=role==='guest';
    var shown=CAMS.slice().sort(function(a,b){return a.mi-b.mi});
    if(guest) shown=shown.slice(0,3);
    host.innerHTML='';
    shown.forEach(function(c,i){
      var b=document.createElement('div');
      b.className='rp-cam';
      b.innerHTML='<span class="rp-cam-pic'+(i%2?' rp-cam-pic--2':'')+'" aria-hidden="true"></span><span class="rp-cam-meta"><b>'+c.w+'</b></span><span class="rp-cam-gate">'+(guest?'Log in to watch':'Watch in the app')+'</span>';
      var save=document.createElement('button');
      save.type='button';
      save.className=SAVE_CLASS+' rp-cam-save';
      save.setAttribute('aria-pressed', isSaved('camera', c.w)?'true':'false');
      save.innerHTML=BOOKMARK+'<span>'+(isSaved('camera', c.w)?'Remove '+c.w+' from Saved':'Save '+c.w)+'</span>';
      save.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();saveThing({kind:'camera',name:c.w,road:'I-80'}, save)});
      b.appendChild(save);
      b.addEventListener('click',function(e){
        if(e.target.closest('.rp-cam-save'))return;
        e.preventDefault();
        if(role==='guest'){
          if(window.tpOpenJoin){
            window.tpOpenJoin({
              title: c.w,
              lede: 'A free account lets you watch this camera.',
              onDone: function(){ if(role==='guest') setRole('free'); }
            });
          }else openWall('signup');
          return;
        }
        window.location.href=appStore();
      });
      host.appendChild(b);
    });
    var n=$('#rp-cam-count');
    if(n) n.textContent=shown.length+' of '+CAMS.length+' cameras on this route';
    var lock=$('#rp-cam-lock');
    if(lock){
      lock.hidden=!guest;
      if(guest){
        lock.textContent='See all '+CAMS.length+' cameras';
        lock.onclick=function(){
          if(window.tpOpenJoin){
            window.tpOpenJoin({
              title: 'See all '+CAMS.length+' cameras',
              lede: 'A free account lets you watch every camera on this route.',
              onDone: function(){ if(role==='guest') setRole('free'); }
            });
          }else openWall('signup');
        };
      }
    }
    buildRoadLayer();
  }

  var liveMap, mapLayers={}, layer='restr', mapFocus='all', buildRestrLayer=function(){}, buildPlaceLayer=function(){}, buildRoadLayer=function(){}, buildTollLayer=function(){}, refreshStops=function(){};
  var MAX_STOPS=3;
  var STOP_MILES=[[/chicago/i,40],[/joliet/i,65],[/gary/i,125],[/toledo/i,183],[/cleveland/i,290],[/pittsburgh|youngstown/i,340],[/bloomsburg/i,415],[/stroudsburg/i,560],[/fort lee/i,800]];
  function escAttr(s){return String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
  function stopNames(){return $$('#rp-stops .rp-input').map(function(i){return i.value.trim()}).filter(Boolean)}
  function mileForStop(name,i,n){
    for(var k=0;k<STOP_MILES.length;k++) if(STOP_MILES[k][0].test(name)) return STOP_MILES[k][1];
    return Math.round(875*(i+1)/(n+1));
  }
  function syncAdd(which){
    var land=which==='land';
    var b=$(land?'#tp-add-stop':'#rp-add-stop');
    var host=$(land?'#tp-stops':'#rp-stops');
    if(b&&host) b.hidden=host.children.length>=MAX_STOPS;
  }
  function addStopRow(which, value){
    var land=which==='land';
    var host=$(land?'#tp-stops':'#rp-stops');
    if(!host||host.children.length>=MAX_STOPS) return;
    var row=document.createElement('div');
    if(land){
      row.className='tp-stopfield';
      row.innerHTML='<input class="tp-site-input" type="text" maxlength="120" autocomplete="off" placeholder="Stop — city, state or ZIP" value="'+escAttr(value)+'"><button type="button" class="tp-stop-x" aria-label="Remove stop">×</button>';
    }else{
      row.className='rp-field rp-stopfield';
      row.innerHTML='<span class="rp-dot" style="background:#5c6b7a"></span><input class="rp-input" type="text" maxlength="120" autocomplete="off" placeholder="Stop — city, state or ZIP" value="'+escAttr(value)+'"><button type="button" class="rp-stop-x" aria-label="Remove stop">×</button>';
    }
    row.querySelector('button').onclick=function(){row.remove();syncAdd(which);if(!land)refreshStops()};
    var input=row.querySelector('input');
    if(!land) input.addEventListener('change',refreshStops);
    host.appendChild(row);
    syncAdd(which);
    if(!value) input.focus();
    return row;
  }
  function syncMapLayers(){
    if(!liveMap) return;
    ['restr','places','roads','tolls'].forEach(function(k){
      if(!mapLayers[k]) return;
      var on=mapFocus==='all'?k!=='tolls':k===mapFocus;
      if(on&&!liveMap.hasLayer(mapLayers[k])) mapLayers[k].addTo(liveMap);
      if(!on&&liveMap.hasLayer(mapLayers[k])) liveMap.removeLayer(mapLayers[k]);
    });
  }
  function paintMapFocus(){
    $$('#rp-mapfocus button').forEach(function(b){b.classList.toggle('on',b.dataset.focus===mapFocus)});
    var mf=$('#rp-mapfilter');
    var show=mapFocus==='all'||mapFocus==='places';
    if(mf) mf.hidden=!show;
    if(!show) closeFilters();
  }
  function applyList(id){
    layer=id;
    $$('.rp-layers button').forEach(function(b){b.classList.toggle('on',b.dataset.layer===id)});
    $$('.rp-panel').forEach(function(p){p.hidden=p.dataset.panel!==id});
    var sc=$('.rp-rail-scroll');
    if(sc) sc.scrollTop=0;
    if(role==='guest'){
      var gate=id==='restr'?'#rp-restr-lock':id==='places'?'#rp-places-lock':id==='roads'?'#rp-cam-lock':'';
      var btn=gate&&$(gate);
      if(btn&&!btn.hidden) btn.scrollIntoView({block:'nearest'});
    }
  }
  function setLayer(id){
    applyList(id);
    mapFocus=(id==='restr'||id==='places'||id==='roads')?id:'tolls';
    paintMapFocus();
    syncMapLayers();
  }
  function setMapFocus(id){
    mapFocus=id;
    paintMapFocus();
    syncMapLayers();
    if(id==='restr'||id==='places'||id==='roads') applyList(id);
  }
  function initMap(){
    var el=$('#rp-map'); if(!el||!window.L) return;
    if(!liveMap){
      liveMap=L.map(el,{zoomControl:false,attributionControl:true});
      L.control.zoom({position:'bottomright'}).addTo(liveMap);
      var streets=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Esri, OSM'});
      var sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Esri'});
      streets.addTo(liveMap);
      var line=[[42.271,-89.094],[41.525,-88.082],[41.593,-87.347],[41.652,-83.538],[41.499,-81.694],[41.004,-76.455],[40.713,-74.006]];
      L.polyline(line,{color:'#005EE9',weight:5,opacity:.9}).addTo(liveMap);
      L.marker(line[0],{icon:L.divIcon({className:'rp-mdot',html:'<img src="assets/planner/start.svg" width="34" height="34" alt="Start">',iconSize:[34,34],iconAnchor:[17,17]})}).addTo(liveMap);
      L.marker(line[line.length-1],{icon:L.divIcon({className:'rp-mdot',html:'<img src="assets/planner/destination.svg" width="38" height="48" alt="Destination">',iconSize:[38,48],iconAnchor:[15,31]})}).addTo(liveMap);
      function pointAtMile(mi){ // interpolate along the car line (875 mi total)
        var mileages=[0,65,125,183,290,415,875],segs=[],i;
        for(i=0;i<line.length-1;i++)segs.push([line[i],line[i+1],mileages[i+1]-mileages[i]]);
        var m=Math.max(0,Math.min(875,mi));
        for(i=0;i<segs.length;i++){
          if(m<=mileages[i+1]||i===segs.length-1){
            var f=(m-mileages[i])/(segs[i][2]||1);
            return [segs[i][0][0]+f*(segs[i][1][0]-segs[i][0][0]),segs[i][0][1]+f*(segs[i][1][1]-segs[i][0][1])];
          }
        }
        return line[line.length-1];
      }
      function mileOf(meta){var m=/mi\s*(\d+)/i.exec(meta||'');return m?+m[1]:null}
      function dot(ll,html,size,anchor){return L.marker(ll,{icon:L.divIcon({className:'rp-mdot',html:html,iconSize:size||[28,28],iconAnchor:anchor||[14,14]})})}
      function poiHtml(src,brand){return '<img class="rp-placepin'+(brand?' rp-placepin--brand':'')+'" src="'+src+'" alt="">'}
      function put(kind,group){
        if(mapLayers[kind]&&liveMap.hasLayer(mapLayers[kind])) liveMap.removeLayer(mapLayers[kind]);
        mapLayers[kind]=group; syncMapLayers();
      }
      buildRestrLayer=function(){
        var marks=[], prev=null;
        RESTR.forEach(function(r,i){
          if(role==='guest'&&i>=3) return;
          var fan=prev!==null&&r.mi-prev<50;
          prev=r.mi;
          var covered=role==='guest'&&i>0;
          var height=covered?'':'<b>'+r.h+'</b>';
          var html='<span class="rp-hchip"'+(fan?' style="transform:translateY(-36px)"':'')+'><img src="assets/planner/height.svg" alt="">'+height+'</span>';
          marks.push(dot(pointAtMile(r.mi),html,[108,32],[16,16]).bindTooltip(covered?r.where:(r.h+' · '+r.where),{direction:'top',opacity:1}));
        });
        put('restr',L.layerGroup(marks));
      };
      buildPlaceLayer=function(){
        var pool=placesNow().shown;
        var marks=[];
        var used=[];
        function seat(mi){
          var m=mi, guard=0;
          while(used.some(function(u){return Math.abs(u-m)<14})&&guard<20){m+=14;guard++}
          if(m>875)m=mi;
          used.push(m);
          return m;
        }
        pool.forEach(function(item){
          var mi=mileOf(item.r.m); if(mi===null) return;
          var ll=pointAtMile(seat(mi));
          var ic=placeIcon(item.c,item.r.n);
          marks.push(dot(ll,poiHtml(ic.src,ic.brand),[32,32],[16,16]).bindTooltip(item.r.n,{direction:'top',opacity:1}));
        });
        put('places',L.layerGroup(marks));
      };
      buildRoadLayer=function(){
        var marks=[];
        var cams=CAMS.slice().sort(function(a,b){return a.mi-b.mi});
        if(role==='guest') cams=cams.slice(0,3);
        cams.forEach(function(c){
          marks.push(dot(pointAtMile(c.mi),'<span class="rp-camdot"><b>Cam</b></span>',[36,18],[18,9]).bindTooltip(c.w,{direction:'top',opacity:1}));
        });
        put('roads',L.layerGroup(marks));
      };
      buildTollLayer=function(){
        put('tolls',L.layerGroup());
      };
      var viaLayer=L.layerGroup().addTo(liveMap);
      refreshStops=function(){
        viaLayer.clearLayers();
        var names=stopNames();
        names.forEach(function(name,i){
          var ll=pointAtMile(mileForStop(name,i,names.length));
          viaLayer.addLayer(dot(ll,'<span class="rp-via">'+(i+1)+'</span>',[22,22],[11,11]).bindTooltip(name,{direction:'top',opacity:1}));
        });
      };
      refreshStops();
      buildRestrLayer(); buildPlaceLayer(); buildRoadLayer(); buildTollLayer();
      
      function fit(){liveMap.invalidateSize();var w=liveMap.getSize().x;liveMap.fitBounds(line,w>700?{paddingTopLeft:[520,60],paddingBottomRight:[40,40]}:{padding:[28,28]})}
      fit();
      $$('.rp-maptype button').forEach(function(b){
        b.addEventListener('click',function(){
          $$('.rp-maptype button').forEach(function(x){x.classList.toggle('on',x===b)});
          if(b.dataset.layer==='sat'){liveMap.removeLayer(streets);sat.addTo(liveMap)}
          else{liveMap.removeLayer(sat);streets.addTo(liveMap)}
        });
      });
    }
    setTimeout(function(){if(!liveMap)return;liveMap.invalidateSize();var w=liveMap.getSize().x;liveMap.fitBounds([[42.271,-89.094],[40.713,-74.006]],w>700?{paddingTopLeft:[520,60],paddingBottomRight:[40,40]}:{padding:[28,28]})},80);
  }

  /* ---------- chips ---------- */
  function setChip(id){
    curCat=id; placePage=0;
    $$('.rp-chip').forEach(function(ch){ch.classList.toggle('on',ch.dataset.cat===id)});
    renderPlaces();
  }
  function applyFilter(id){
    $$('#rp-pins .rp-pin[data-cat]').forEach(function(p){
      p.style.display=(id==='all'||p.getAttribute('data-cat')===id)?'':'none';
    });
    var paid=$('#rp-paid-card');
    if(paid) paid.style.display=(id==='all'||id==='truckstops')?'':'none';
  }

  /* ---------- modal ---------- */
  var tollPending=false, tollKind='see', loginMode=false, promoteToFreeOnOrderClose=false;
  function showStep(name){
    ['account','order','done'].forEach(function(s){
      var el=$('#rp-step-'+s);
      if(el) el.hidden=s!==name;
    });
  }
  function paintAccountCopy(){
    var h=$('#rp-step-account h3'), p=$('#rp-step-account .lede');
    var email=$('#rp-auth-email'), link=$('#rp-auth-login'), label=$('#rp-auth-switch-label');
    if(email) email.textContent=loginMode?'LOG IN':'SIGN UP WITH EMAIL';
    if(link) link.textContent=loginMode?'Create an account':'Log in';
    if(label) label.textContent=loginMode?'New to Trucker Path?':'Already have an account?';
    if(!h||!p) return;
    if(tollPending){
      h.textContent=loginMode?'Log In to Price This Run':'Create an Account to Price This Run';
      p.textContent='Next is membership. Then open the app and turn on Avoid Tolls. That is where you see the tolls on this run, and the route that misses them.';
    }else if(loginMode){
      h.textContent='Log in';
      p.textContent='A free account lists the other clearances, the other places, and every camera location on this page. Tolls, and the truck route around the low bridge, come with membership.';
    }
  }
  function openPlaceAction(){openWall('app')}
  function membershipCopy(kind){
    if(kind==='pitch'){
      return {
        sheetTitle:'Become a Trucker Path Member',
        sheetLede:'A standard rig is 13 ft 6 in tall. You take the truck route around the bridge that rig does not clear. You see the toll for the run, by transponder, cash, or video, and a route around the booths with the time and miles it adds.',
        orderH:'Become a Trucker Path Member',
        orderP:'A standard rig is 13 ft 6 in tall. You take the truck route around the bridge that rig does not clear. You see the toll for the run, by transponder, cash, or video, and a route around the booths with the time and miles it adds.',
        doneP:'You have the truck route around that bridge, and the toll for the run.',
        haveH:'You\'re a Member',
        haveP:'You have the truck route around that bridge, and the toll for the run.'
      };
    }
    if(kind==='truck'){
      return {
        sheetTitle:'Become a Trucker Path Member',
        sheetLede:'This car route goes under a bridge with 13 ft 1 in of clearance. A standard rig is 13 ft 6 in tall and does not clear that bridge. Truck Route 1 goes around it.',
        orderH:'Become a Trucker Path Member',
        orderP:'This car route goes under a bridge with 13 ft 1 in of clearance. A standard rig is 13 ft 6 in tall and does not clear that bridge. Truck Route 1 goes around it.',
        doneP:'Truck Route 1 goes around the US-30 bridge in Joliet. That bridge has 13 ft 1 in of clearance.',
        haveH:'You\'re a Member',
        haveP:'Truck Route 1 goes around the US-30 bridge in Joliet. That bridge has 13 ft 1 in of clearance.'
      };
    }
    if(kind==='avoid'){
      return {
        sheetTitle:'Become a Trucker Path Member',
        sheetLede:'Membership shows a route around the booths on this run, and what that changes in the toll, the time, and the miles.',
        orderH:'Become a Trucker Path Member',
        orderP:'Membership shows a route around the booths on this run, and what that changes in the toll, the time, and the miles.',
        doneP:'You have a route around the booths on this run, with the time and miles.',
        haveH:'You\'re a Member',
        haveP:'You have a route around the booths on this run, with the time and miles.'
      };
    }
    return {
      sheetTitle:'Become a Trucker Path Member',
      sheetLede:'Membership shows the toll for this run by transponder, cash, or video. It also shows a route around the booths, and the time and miles that route adds.',
      orderH:'Become a Trucker Path Member',
      orderP:'Membership shows the toll for this run by transponder, cash, or video. It also shows a route around the booths, and the time and miles that route adds.',
      doneP:'You have the toll cost for this run, and a route around the booths.',
      haveH:'You\'re a Member',
      haveP:'You have the toll cost for this run, and a route around the booths.'
    };
  }
  function openFixedSheet(kind){
    if(!window.tpOpenJoin) return false;
    var paid=kind==='toll'||kind==='truck'||kind==='pitch';
    var title='See the rest on this page';
    var lede='An account lists the other clearances, the other places, and every camera location on this page.';
    tollPending=paid;
    if(!paid) loginMode=false;
    if(paid){
      var copy=membershipCopy(kind==='truck'?'truck':tollKind);
      title=copy.sheetTitle;
      lede=copy.sheetLede;
    }else if(kind==='saveplace'&&pendingSave){
      title='Save '+pendingSave.name;
      lede='A free account keeps it here and in the Trucker Path app on your phone.';
    }else if(kind==='savecam'&&pendingSave){
      title='Save '+(pendingSave.name||'this camera');
      lede='A free account keeps it here and in the Trucker Path app on your phone.';
    }else if(kind==='saveroute'){
      title='Save this route';
      lede='Your route and the warnings on it stay with you — here and on your phone.';
    }
    window.tpOpenJoin({
      title: title,
      lede: lede,
      art: paid ? false : true,
      paid: paid,
      footText: paid ? 'Already have an account? These sign you in.' : '',
      onDone: function(){
        var hop=pendingSave&&pendingSave.kind!=='route'?pendingSave.kind:'';
        var savedRoute=pendingSave&&pendingSave.kind==='route';
        if(pendingSave){rememberSave(pendingSave); pendingSave=null}
        if(paid){
          leaveForMembership();
          return;
        }
        if(role==='guest') setRole('free');
        if(savedRoute) paintSaveRoute();
        if(hop) window.location.href='/account/saved/#'+(hop==='place'?'places':'cameras');
      },
      onClose: function(){ if(paid) tollPending=false; }
    });
    return true;
  }
  function openWall(kind, keepSave){
    if(kind==='pay'){ openMembership('truck'); return }
    var h=$('#rp-step-account h3'), p=$('#rp-step-account .lede'), m=$('#rp-modal');
    if(!m) return;
    if((kind==='toll'||kind==='truck'||kind==='signup'||kind==='saveplace'||kind==='savecam'||kind==='saveroute') && role==='guest' && openFixedSheet(kind)) return;
    var note=$('#rp-auth-free-note');
    if(note) note.hidden=false;
    if(!keepSave) pendingSave=null;
    if(kind!=='toll'&&kind!=='truck'){tollPending=false; loginMode=false}
    if(kind==='pay'&&role==='member') kind='have';
    showStep('account');
    m.classList.remove('is-order','is-done');
    m.classList.toggle('is-pay', kind==='pay');
    m.classList.toggle('is-app', kind==='app'||kind==='have'||kind==='saved'||kind==='savedplace'||kind==='savedcam');
    m.classList.toggle('is-toll', kind==='toll');
    if(kind==='toll') tollPending=true;
    if(h&&p){
      if(kind==='pay'){
        h.textContent='The truck route around this bridge is part of membership';
        p.textContent='Membership calculates Truck Route 1 so a standard rig misses the 13 ft 1 in bridge on US-30. Drive it in the Trucker Path app.';
      }else if(kind==='have'){
        h.textContent='Truck Route 1 is included with your membership';
        p.textContent='It avoids the 13 ft 1 in bridge on US-30. Drive it in the Trucker Path app.';
      }else if(kind==='saved'){
        h.textContent='This route is saved to your account';
        p.textContent='It is in Saved, with your places and cameras. Truck Route 1 and Truck Route 2 stay with membership.';
      }else if(kind==='saveplace'){
        h.textContent='Save This Place';
        p.textContent='An account saves it, the same way it saves a camera. It is in the Trucker Path app, in Address Book.';
      }else if(kind==='savecam'){
        h.textContent='Save This Camera';
        p.textContent='An account saves it, the same way it saves a place. This traffic camera opens in the Trucker Path app. Saved cameras are in Address Book.';
      }else if(kind==='savedplace'){
        h.textContent='This place is saved to your account';
        p.textContent='Open Address Book in the Trucker Path app. It is listed in Saved, with your cameras.';
      }else if(kind==='savedcam'){
        h.textContent='This camera is saved to your account';
        p.textContent='This traffic camera opens in the Trucker Path app. Saved cameras are in Address Book.';
      }else if(kind==='app'){
        h.textContent='Open the Trucker Path app';
        p.textContent='The traffic camera, Check, and Call are in the app. 511 alerts are in the app too. This page keeps the clearances, the places, and the camera locations.';
      }else if(kind!=='toll'){
        h.textContent='Create a free account to see the rest on this page';
        p.textContent='A free account lists the other clearances, the other places, and every camera location on this page. Tolls, and the truck route around the low bridge, come with membership.';
      }
    }
    var jump=$('#rp-saved-link');
    if(jump) jump.hidden=!(kind==='saved'||kind==='savedplace'||kind==='savedcam');
    paintAccountCopy();
    m.classList.add('on');
  }
  function showMemberStay(kind){
    var copy=membershipCopy(kind);
    openWall('have');
    var h=$('#rp-step-account h3'), p=$('#rp-step-account .lede');
    if(h) h.textContent=copy.haveH;
    if(p) p.textContent=copy.haveP;
  }
  function membershipContent(){
    if(tollKind==='pitch') return 'tpw_planner_membership';
    if(tollKind==='truck') return 'tpw_planner_inline';
    return 'tpw_planner_toll';
  }
  function leaveForMembership(){
    if(role==='member'){window.location.href=appStore(); return}
    var here=new URLSearchParams(location.search);
    var q=new URLSearchParams();
    q.set('utm_campaign','tpweb_planner');
    q.set('utm_content',membershipContent());
    ['utm_source','utm_medium','utm_term','gclid','fbclid'].forEach(function(k){
      var v=here.get(k); if(v) q.set(k,v);
    });
    var base=role==='free'?'https://truckerpath.com/checkout?seats=1&':'https://truckerpath.com/signup?';
    window.location.href=base+q.toString();
  }
  function openMembership(which){
    tollKind=which==='truck'?'truck':which;
    if(which==='pitch'||role!=='guest'){ leaveForMembership(); return }
    var sheetKind=tollKind==='truck'?'truck':'toll';
    if(openFixedSheet(sheetKind)) return;
    leaveForMembership();
  }
  function paintPitch(){
    $$('.js-pitch').forEach(function(b){b.textContent=role==='member'?'Open in the app':'Start 7 days free'});
  }
  function showOrder(){
    var m=$('#rp-modal'), h=$('#rp-step-order h3'), p=$('#rp-step-order .lede');
    var copy=membershipCopy(tollKind);
    if(!m) return;
    m.classList.remove('is-pay','is-app','is-toll','is-done');
    m.classList.add('on','is-order');
    showStep('order');
    if(h) h.textContent=copy.orderH;
    if(p) p.textContent=copy.orderP;
  }
  function accountSuccess(){
    var hop=pendingSave&&pendingSave.kind!=='route'?pendingSave.kind:'';
    var savedRoute=pendingSave&&pendingSave.kind==='route';
    if(pendingSave){rememberSave(pendingSave); pendingSave=null}
    if(tollPending){
      leaveForMembership();
      return;
    }
    if(role==='guest') setRole('free');
    closeModal();
    if(savedRoute) paintSaveRoute();
    if(hop) window.location.href='/account/saved/#'+(hop==='place'?'places':'cameras');
  }
  function confirmOrder(){
    promoteToFreeOnOrderClose=false;
    tollPending=false;
    leaveForMembership();
  }
  function openModal(){openWall('signup')}
  function bindSignups(){
    $$('.js-signup').forEach(function(b){b.onclick=function(){openWall('signup')}});
    $$('.js-unlock').forEach(function(b){b.onclick=function(){openWall('signup')}});
    $$('.js-pitch').forEach(function(b){b.onclick=function(){openMembership('pitch')}});
    $$('.js-pay').forEach(function(b){b.onclick=function(){openMembership('truck')}});
    function openToll(kind){
      loginMode=false;
      openMembership(kind);
    }
    var tollSee=$('#rp-toll-see'), tollAvoid=$('#rp-toll-avoid'), tollAvoidMember=$('#rp-toll-avoid-member'), tollCard=$('#rp-toll-card');
    if(tollSee) tollSee.onclick=function(){openToll('see')};
    if(tollCard) tollCard.onclick=function(){openToll('see')};
    if(tollAvoid) tollAvoid.onclick=function(){openToll('avoid')};
    if(tollAvoidMember) tollAvoidMember.onclick=function(){openToll('avoid')};
    var google=$('#rp-auth-google'), email=$('#rp-auth-email'), login=$('#rp-auth-login');
    var orderGo=$('#rp-order-go'), orderBack=$('#rp-order-back');
    if(google) google.onclick=accountSuccess;
    if(email) email.onclick=accountSuccess;
    if(login) login.onclick=function(e){
      e.preventDefault();
      var next=!loginMode;
      if(!tollPending) openWall('signup');
      loginMode=next;
      paintAccountCopy();
    };
    if(orderGo) orderGo.onclick=confirmOrder;
    if(orderBack) orderBack.onclick=function(){closeModal()};
    $$('.js-appgo').forEach(function(b){b.onclick=function(){openWall('app')}});
    var appCta=$('#rp-modal .js-app-cta')||document.querySelector('#rp-modal .js-app-cta');
    if(appCta) appCta.onclick=function(){window.location.href=appStore()};
    $$('.js-app').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
  }
  function closeModal(){
    var m=$('#rp-modal');
    if(!m) return;
    var done=m.classList.contains('is-done');
    var ordering=m.classList.contains('is-order');
    var promote=promoteToFreeOnOrderClose;
    m.classList.remove('on','is-pay','is-app','is-toll','is-order','is-done');
    promoteToFreeOnOrderClose=false;
    tollPending=false;
    loginMode=false;
    showStep('account');
    if(done) setLayer(tollKind==='truck'||tollKind==='pitch'?'restr':'tolls');
    else if(ordering&&promote) setRole('free');
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded',function(){
    $$('form').forEach(function(f){
      f.setAttribute('novalidate','');
      f.addEventListener('submit',function(e){e.preventDefault();
        var o=$('#trp-static-origin'),d=$('#trp-static-destination');
        if(o)o.value=o.value||'Chicago, IL';
        if(d)d.value=d.value||'Dallas, TX';
        var carried=$$('#tp-stops input').map(function(i){return i.value.trim()}).filter(Boolean);
        var box=$('#rp-stops');
        if(box) box.innerHTML='';
        carried.forEach(function(name){addStopRow('rp', name)});
        goResult(o?o.value:'',d?d.value:'');
      });
    });
    $$('a[href*="truck-route-planner/result"]').forEach(function(a){
      a.addEventListener('click',function(e){
        e.preventDefault();
        var q=new URLSearchParams(a.getAttribute('href').split('?')[1]||'');
        goResult(q.get('o')||'',q.get('d')||'');
      });
    });
    $$('.tp-planner-lane').forEach(function(a){
      if(!a.hasAttribute('data-from')) return;
      a.addEventListener('click',function(e){
        e.preventDefault();
        var o=$('#trp-static-origin'), d=$('#trp-static-destination');
        if(o) o.value=a.getAttribute('data-from')||'';
        if(d) d.value=a.getAttribute('data-to')||'';
        var box=document.getElementById('tp-check');
        if(box) box.scrollIntoView({behavior:'smooth', block:'center'});
        if(o) o.focus();
      });
    });
    $('#rp-back').addEventListener('click',function(){$('#rp-result').hidden=true;var p=$('#rp-places-page');if(p)p.hidden=true;document.querySelector('main').style.display='';document.body.classList.add('tp-site-chrome--dark-hero');window.scrollTo({top:0})});
    var backPlaces=$('#rp-back-places');
    if(backPlaces)backPlaces.addEventListener('click',function(){showResult()});
    $$('[data-open-places]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();showPlaces()})});
    buildFilterMenus();
    $$('.rp-placefilter,.rp-mapfilter').forEach(function(root){
      var btn=root.querySelector('.rp-ff-btn');
      if(!btn) return;
      btn.addEventListener('click',function(e){
        e.stopPropagation();
        var menu=root.querySelector('.rp-ff-menu');
        var willOpen=menu&&menu.hidden;
        closeFilters();
        if(willOpen){menu.hidden=false;btn.setAttribute('aria-expanded','true')}
      });
    });
    document.addEventListener('click',closeFilters);
    $$('.rp-chip').forEach(function(ch){ch.addEventListener('click',function(){setChip(ch.dataset.cat)})});
    $$('.rp-opt-locked').forEach(function(b){b.addEventListener('click',function(){openMembership('truck')})});
    $$('.rp-layers button').forEach(function(b){b.addEventListener('click',function(){setLayer(b.dataset.layer)})});
    $$('#rp-mapfocus button').forEach(function(b){b.addEventListener('click',function(){setMapFocus(b.dataset.focus)})});
    paintMapFocus();
    $$('.rp-cam').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();openWall('app')})});
    $$('.rp-btn-check,.rp-btn-call').forEach(function(b){b.addEventListener('click',openPlaceAction)});
    $$('.tp-site-header a,.tp-site-header button').forEach(function(a){
      var txt=(a.textContent||'').trim().toLowerCase();
      if(txt==='log in'||txt==='sign up'){
        a.addEventListener('click',function(e){
          e.preventDefault();
          if(!window.tpOpenJoin) return;
          window.tpOpenJoin({
            title:'',
            lede:'',
            art:false,
            href:'https://truckerpath.com/signup?utm_campaign=tpweb_planner&utm_content=tpw_planner_nav',
            footText:'New here? These sign you up too.',
            onDone:function(){ if(role==='guest') setRole('free'); }
          });
        });
      }
    });
    $$('.rp-bottombar .js-signup').forEach(function(b){b.addEventListener('click',openModal)});
    $('#rp-save').addEventListener('click',function(){
      var item={kind:'route', name:'Rockford, IL to New York, NY'};
      if(isSaved('route', item.name)) return;
      if(role==='guest'){pendingSave=item; openWall('saveroute', true)}
      else {rememberSave(item); paintSaveRoute()}
    });
    $$('.rp-place-save').forEach(function(b){
      b.addEventListener('click',function(e){
        e.preventDefault();
        e.stopPropagation();
        saveThing({kind:'place', name:b.getAttribute('data-name')||'This place', road:''}, b);
      });
    });
    var addLand=$('#tp-add-stop'), addResult=$('#rp-add-stop'), recheck=$('#rp-recheck');
    if(addLand) addLand.addEventListener('click',function(){addStopRow('land')});
    if(addResult) addResult.addEventListener('click',function(){addStopRow('rp')});
    if(recheck) recheck.addEventListener('click',function(){refreshStops()});
    $('#rp-modal .x').addEventListener('click',closeModal);
    $('#rp-modal .dim').addEventListener('click',closeModal);
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});
    $$('.rp-bar .seg[data-seg=role] button').forEach(function(b){b.addEventListener('click',function(){setRole(b.dataset.v)})});
    $$('.rp-mininav button').forEach(function(b){b.addEventListener('click',function(){
      $$('.rp-mininav button').forEach(function(x){x.classList.toggle('on',x===b)});
      var el=document.getElementById(b.dataset.gotoCard); if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
    })});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('.rp-mininav button').forEach(function(x){x.classList.toggle('on',x.dataset.gotoCard===e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
    ['rp-restr-card','rp-places-card','rp-roads-card'].forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
    bindSignups();
    var prev=$('#rp-page-prev'), next=$('#rp-page-next');
    if(prev) prev.addEventListener('click',function(){placePage--;renderPlaces()});
    if(next) next.addEventListener('click',function(){placePage++;renderPlaces()});
    $('#rp-dev-phone').addEventListener('click',function(){document.body.classList.add('rp-phone-mode');$('#rp-iframe').src=location.href});
    $('#rp-dev-exit').addEventListener('click',function(){document.body.classList.remove('rp-phone-mode')});
    var saved='guest';
    try{saved=localStorage.getItem('rp-role')||'guest'}catch(e){}
    setRole(saved);
    var lane=new URLSearchParams(location.search);
    var laneFrom=lane.get('from'), laneTo=lane.get('to');
    if(laneFrom||laneTo){
      var landO=$('#trp-static-origin'), landD=$('#trp-static-destination');
      if(landO&&laneFrom) landO.value=laneFrom;
      if(landD&&laneTo) landD.value=laneTo;
      var landBox=document.getElementById('tp-check');
      if(landBox) landBox.scrollIntoView({behavior:'smooth', block:'start'});
    }
    function openHashed(){
      if(location.hash==='#result'&&$('#rp-result').hidden)goResult('Rockford, IL','New York, NY');
    }
    openHashed();
    window.addEventListener('hashchange',openHashed);
    window.addEventListener('load',openHashed);
  });

  function paintSaveRoute(){
    var btn=$('#rp-save'), note=$('#rp-save-note');
    var on=isSaved('route','Rockford, IL to New York, NY');
    if(btn){
      btn.textContent=on?'Saved':'Save route';
      btn.setAttribute('aria-pressed', on?'true':'false');
    }
    if(note) note.hidden=true;
  }
  function showResult(){
    var p=$('#rp-places-page'); if(p)p.hidden=true;
    document.querySelector('main').style.display='none';
    $('#rp-result').hidden=false;
    document.body.classList.remove('tp-site-chrome--dark-hero');
    window.scrollTo({top:0});
    initMap();
    paintSaveRoute();
  }
  function showPlaces(){
    $('#rp-result').hidden=true;
    document.querySelector('main').style.display='none';
    $('#rp-places-page').hidden=false;
    document.body.classList.remove('tp-site-chrome--dark-hero');
    window.scrollTo({top:0});
  }
  var SAMPLE={o:'Rockford, IL, United States',d:'New York, NY, United States'};
  function goResult(o,d){
    // the prototype carries one sample route — keep inputs and map consistent
    if($('#rp-origin'))$('#rp-origin').value=SAMPLE.o;
    if($('#rp-dest'))$('#rp-dest').value=SAMPLE.d;
    showResult();
  }
})();
