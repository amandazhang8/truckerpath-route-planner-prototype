/* Prototype interactions — not part of the shipped page */
(function(){
  if(window.self!==window.top){document.addEventListener('DOMContentLoaded',function(){var b=document.querySelector('.rp-bar');if(b)b.style.display='none'})}
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* ---------- sample data (placeholder, not real) ---------- */
  var CATS=[
    {id:'truckstops',label:'Truck stops',count:214,icon:'assets/locations/type-icons/truck-stops.svg'},
    {id:'parking',label:'Truck parking',count:96,icon:'assets/locations/type-icons/truck-parking.svg'},
    {id:'diesel',label:'Diesel stations',count:143,icon:'assets/locations/type-icons/fuel-stops.svg'},
    {id:'rest',label:'Rest areas',count:38,icon:'assets/locations/type-icons/rest-areas.svg'},
    {id:'hotels',label:'Hotels with truck parking',count:58,icon:'assets/locations/type-icons/hotels.svg'},
    {id:'walmart',label:'Walmarts with truck parking',count:22,icon:'assets/locations/type-icons/walmart-stores.svg'},
    {id:'repair',label:'Truck repair',count:31,icon:'assets/locations/type-icons/repair-shops.svg'},
    {id:'tires',label:'Truck tires',count:14,icon:'assets/locations/type-icons/tire-shops.svg'},
    {id:'wash',label:'Truck wash',count:9,icon:'assets/locations/type-icons/truck-washes.svg'},
    {id:'weigh',label:'Weigh stations',count:12,icon:'assets/locations/type-icons/weigh-stations.svg'},
    {id:'scales',label:'Scales',count:7,icon:'assets/locations/type-icons/truck-scales.svg'}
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
      {n:'Flying J — Seville, OH',m:'mi 402 · 0.6 mi off'},
      {n:'Pilot — Clarion, PA',m:'mi 525 · 1.1 mi off',x:1},
      {n:'TA — Bloomsburg, PA',m:'mi 645 · on exit',x:1},
      {n:'Sunoco — Columbia, NJ',m:'mi 760 · 0.9 mi off',x:1}],
    parking:[
      {n:'Hampton Truck Stop — Elgin, IL',m:'mi 48 · on route'},
      {n:'Paid lot — Gary, IN',m:'mi 132 · 0.4 mi off'},
      {n:'Rest area — I-80 E, mm 187',m:'mi 355 · on route'},
      {n:'Secured yard — Toledo, OH',m:'mi 296 · 1.2 mi off',x:1},
      {n:'Travel Center lot — Bloomsburg, PA',m:'mi 647 · on exit',x:1}],
    diesel:[
      {n:'Thorntons — Rockford, IL',m:'mi 4 · 0.5 mi off'},
      {n:'Casey’s — Merrillville, IN',m:'mi 118 · on exit'},
      {n:'Loves — Hubbard, OH',m:'mi 340 · 0.7 mi off'},
      {n:'Petro — Clarion, PA',m:'mi 527 · on site',x:1},
      {n:'Flying J — Bloomsburg, PA',m:'mi 643 · 0.3 mi off',x:1}],
    rest:[
      {n:'Rest area — I-39 S, mm 4',m:'mi 22 · on route'},
      {n:'Rest area — I-80 E, mm 187',m:'mi 355 · on route'},
      {n:'Rest area — I-80 E, mm 310',m:'mi 478 · on route',x:1},
      {n:'Rest area — I-80 E, mm 284',m:'mi 452 · on route',x:1}],
    hotels:[
      {n:'Red Roof — Joliet, IL',m:'mi 66 · 1.2 mi off'},
      {n:'Best Western — Hubbard, OH',m:'mi 342 · 2.0 mi off'},
      {n:'Hampton Inn — Bloomsburg, PA',m:'mi 646 · 1.5 mi off',x:1}],
    walmart:[
      {n:'Walmart — DeKalb, IL',m:'mi 30 · 1.1 mi off'},
      {n:'Walmart — Portage, IN',m:'mi 124 · 2.2 mi off'},
      {n:'Walmart — Bloomsburg, PA',m:'mi 644 · 1.6 mi off',x:1}],
    repair:[
      {n:'Speedco — Joliet, IL',m:'mi 63 · on exit'},
      {n:'Diesel Doctor — Toledo, OH',m:'mi 294 · 0.9 mi off'},
      {n:'TA Truck Service — Bloomsburg, PA',m:'mi 645 · on exit',x:1}],
    tires:[
      {n:'Love’s Tire Pass — Joliet, IL',m:'mi 65 · 0.7 mi off'},
      {n:'Bridgestone — Clarion, PA',m:'mi 526 · 1.3 mi off',x:1}],
    wash:[
      {n:'Blue Beacon — Joliet, IL',m:'mi 64 · 1.0 mi off'},
      {n:'Wash Guys — Bloomsburg, PA',m:'mi 648 · 0.8 mi off',x:1}],
    weigh:[
      {n:'Weigh station — I-80 E, mm 12 (Lansing, IL)',m:'mi 82'},
      {n:'Weigh station — Indiana Toll Road, mm 21',m:'mi 145'},
      {n:'Weigh station — I-80 E, mm 310 (Stroudsburg, PA)',m:'mi 705',x:1}],
    scales:[
      {n:'Cat scale — Love’s, Joliet, IL',m:'mi 65 · on site'},
      {n:'Cat scale — Petro, Clarion, PA',m:'mi 527 · on site',x:1}]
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
  var ALERTS=[
    {t:'ROAD CLOSED',h:'I-80 E — all lanes closed near Bloomsburg, PA (mm 242)',m:'Crash · Detour via SR-487 · Updated 8:41 AM ET'},
    {t:'CONSTRUCTION',h:'Indiana Toll Road — lane restriction mm 21–25',m:'Expect delays · Updated 7:58 AM ET',x:1},
    {t:'INCIDENT',h:'I-80 E — crash, right shoulder blocked mm 187 (IL)',m:'Updated 8:22 AM ET',x:1},
    {t:'CONSTRUCTION',h:'I-80 E — ramp closed at exit 187 (Joliet, IL)',m:'Detour posted · Updated 6:40 AM ET',x:1},
    {t:'INCIDENT',h:'I-80 E — stalled vehicle, right lane mm 310 (OH)',m:'Updated 8:47 AM ET',x:1},
    {t:'CONSTRUCTION',h:'I-80 E — overnight lane closure mm 284–290 (OH)',m:'10 PM–6 AM · Updated 5:12 AM ET',x:1},
    {t:'INCIDENT',h:'I-95 UPPER LEVEL — accident, all lanes blocked',m:'GW Bridge approach · Updated 8:55 AM ET',x:1},
    {t:'CONSTRUCTION',h:'I-80 E — width restriction 12 ft near Stroudsburg, PA',m:'Updated yesterday',x:1}
  ];

  /* ---------- state ---------- */
  var role='guest', curCat='all';
  function setRole(r){
    role=r; document.body.setAttribute('data-role',r);
    $$('.rp-bar .seg[data-seg=role] button').forEach(function(b){b.classList.toggle('on',b.dataset.v===r)});
    renderPlaces(); renderRoads(); renderRestr();
  }
  function renderRestr(){
    var panel=$('.rp-panel[data-panel=restr]'); if(!panel) return;
    var rows=$$('.rp-panel[data-panel=restr] .rp-restr-row');
    var visible=role==='guest'?5:rows.length;
    rows.forEach(function(r,i){r.style.display=(role==='guest'&&i>=visible)?'none':''});
    var lock=$('#rp-restr-lock');
    if(lock){
      var hiddenN=Math.max(0,7-visible);
      var t=lock.querySelector('.rp-morebanner-t');
      if(t) t.textContent=role==='guest'
        ? '+'+hiddenN+' more tight fits on this route — sign up free to see them.'
        : '';
      lock.style.display=(role==='guest'&&hiddenN>0)?'block':'none';
    }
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
  function renderPlaces(){
    var host=$('#rp-list'); if(!host) return;
    host.innerHTML='';
    CATS.forEach(function(c){
      var sec=document.createElement('div');
      sec.className='rp-sec'; sec.setAttribute('data-cat',c.id);
      var rows=ROWS[c.id]||[];
      var free=rows.filter(function(r){return !r.x}).length;
      var extra=rows.filter(function(r){return r.x}).length;
      var showRows=rows.slice();
      if(curCat!=='all'&&curCat!==c.id) showRows=[];
      showRows.forEach(function(r){
        var ic=placeIcon(c,r.n);
        var d=document.createElement('a');
        d.href='#'; d.title='Opens the place page';
        d.className='tpl-nearby-card';
        d.innerHTML='<span class="tpl-nearby-card__icon'+(ic.brand?' tpl-nearby-card__icon--brand':'')+'"><img src="'+ic.src+'" alt=""></span><span class="tpl-nearby-card__copy"><span class="tpl-nearby-card__name">'+r.n+'</span><span class="tpl-nearby-card__address">'+r.m+'</span></span>';
        d.addEventListener('click',function(e){e.preventDefault()});
        sec.appendChild(d);
      });
      if(showRows.length){
        if(c.id==='weigh'){
          var note=document.createElement('div');
          note.className='rp-status-note';
          note.innerHTML='ⓘ Weigh station open / closed status is available in the Trucker Path app.';
          sec.appendChild(note);
        }
        host.appendChild(sec);
      }
    });
    // header chip + lock copy follow current filter
    var c=catById(curCat)||{label:'places',count:1047};
    var lock=$('#rp-places-lock');
    if(lock){
      var t=lock.querySelector('.rp-morebanner-t');
      if(t) t.textContent='';
    }
    applyFilter(curCat);
    bindSignups();
  }

  /* ---------- roads list ---------- */
  function renderRoads(){
    var host=$('#rp-alerts'); if(!host||!$('#rp-n-closure')) return;
    host.innerHTML='';
    var closures=ALERTS.filter(function(a){return a.t==='ROAD CLOSED'}).length,
        cons=ALERTS.filter(function(a){return a.t==='CONSTRUCTION'}).length,
        inc=ALERTS.filter(function(a){return a.t==='INCIDENT'}).length;
    $('#rp-n-closure').textContent=closures;
    $('#rp-n-cons').textContent=cons;
    $('#rp-n-inc').textContent=inc;
    ALERTS.forEach(function(a){
      if(role==='guest'&&a.x) return;
      var d=document.createElement('div');
      d.className='rp-alert'+(a.t!=='ROAD CLOSED'?' info':'')+(a.x?' rp-extra':'');
      d.innerHTML='<div class="t">'+a.t+'</div><h4>'+a.h+'</h4><div class="meta">'+a.m+'</div>';
      host.appendChild(d);
    });
    var chip=$('#rp-roads-chip');
    if(chip) chip.textContent=(role==='guest')?('1 of '+ALERTS.length+' shown'):('all of '+ALERTS.length+' shown');
    var lock=$('#rp-roads-lock');
    if(lock){
      var t=lock.querySelector('.rp-morebanner-t');
      if(t) t.textContent=(ALERTS.length-1)+' more alerts on this drive — sign up to read them.';
    }
    bindSignups();
  }

  var liveMap, mapLayers={}, layer='places';
  function syncMapLayers(){
    if(!liveMap||!mapLayers.restr) return;
    ['restr','places','roads'].forEach(function(k){
      var on=k===layer;
      if(on&&!liveMap.hasLayer(mapLayers[k])) mapLayers[k].addTo(liveMap);
      if(!on&&liveMap.hasLayer(mapLayers[k])) liveMap.removeLayer(mapLayers[k]);
    });
  }
  function setLayer(id){
    layer=id;
    $$('.rp-layers button').forEach(function(b){b.classList.toggle('on',b.dataset.layer===id)});
    $$('.rp-panel').forEach(function(p){p.hidden=p.dataset.panel!==id});
    syncMapLayers();
    var tabs=$('.rp-layers'), side=$('.rp-side');
    if(tabs&&side) side.scrollTop=Math.max(0, tabs.offsetTop-8);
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
      L.polyline(line,{color:'#1a73e8',weight:5,opacity:0.95}).addTo(liveMap);
      function dot(ll,html){return L.marker(ll,{icon:L.divIcon({className:'rp-mdot',html:html,iconSize:[28,28],iconAnchor:[14,14]})})}
      L.marker(line[0],{icon:L.divIcon({className:'rp-mdot',html:'<i class="st"></i>',iconSize:[18,18],iconAnchor:[9,9]})}).addTo(liveMap);
      L.marker(line[line.length-1],{icon:L.divIcon({className:'rp-mdot',html:'<i class="en"></i>',iconSize:[18,18],iconAnchor:[9,9]})}).addTo(liveMap);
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
      var placeMarkers=[];
      CATS.forEach(function(c){(ROWS[c.id]||[]).forEach(function(r){
        var mi=mileOf(r.m); if(mi===null)return;
        placeMarkers.push(dot(pointAtMile(mi),'<i class="pp"></i>'));
      })});
      mapLayers.restr=L.layerGroup([
        dot(pointAtMile(0),'<i class="hz">13\'1"</i>'),
        dot(pointAtMile(85),'<i class="hz">13\'10"</i>')
      ]);
      mapLayers.places=L.layerGroup(placeMarkers);
      mapLayers.roads=L.layerGroup([
        dot(pointAtMile(645),'<i class="hz">Closed</i>'),
        dot(pointAtMile(65),'<i class="hz">Cam</i>')
      ]);
      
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
    curCat=id;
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
  function openWall(kind){
    var h=$('#rp-modal h3'), p=$('#rp-modal .lede');
    $('#rp-modal').classList.toggle('is-pay', kind==='pay');
    if(h&&p){
      if(kind==='pay'){
        h.textContent='Live cameras and the rest of the list are for members';
        p.textContent='A membership opens every camera on this route, and the places past the free ones.';
      }else{
        h.textContent='Create a free account to keep going';
        p.textContent='You can already see the closure and one place. A free account opens the other alerts and places. Live cameras stay with members.';
      }
    }
    $('#rp-modal').classList.add('on');
  }
  function openModal(){openWall('signup')}
  function bindSignups(){
    $$('.js-signup').forEach(function(b){b.onclick=function(){openWall('signup')}});
    $$('.js-pay').forEach(function(b){b.onclick=function(){openWall('pay')}});
    $$('.js-app').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
  }
  function closeModal(){$('#rp-modal').classList.remove('on')}

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded',function(){
    $$('form').forEach(function(f){
      f.setAttribute('novalidate','');
      f.addEventListener('submit',function(e){e.preventDefault();
        var o=$('#trp-static-origin'),d=$('#trp-static-destination');
        if(o)o.value=o.value||'Chicago, IL';
        if(d)d.value=d.value||'Dallas, TX';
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
    $('#rp-back').addEventListener('click',function(){$('#rp-result').hidden=true;var p=$('#rp-places-page');if(p)p.hidden=true;document.querySelector('main').style.display='';document.body.classList.add('tp-site-chrome--dark-hero');window.scrollTo({top:0})});
    var backPlaces=$('#rp-back-places');
    if(backPlaces)backPlaces.addEventListener('click',function(){showResult()});
    $$('[data-open-places]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();showPlaces()})});
    $$('.rp-chip').forEach(function(ch){ch.addEventListener('click',function(){setChip(ch.dataset.cat)})});
    $$('.rp-opt-locked').forEach(function(b){b.addEventListener('click',function(){openWall('pay')})});
    $$('.rp-layers button').forEach(function(b){b.addEventListener('click',function(){setLayer(b.dataset.layer)})});
    $$('.rp-cam').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();if(role==='guest')openWall('signup');else if(role==='free')openWall('pay')})});
    $$('.tp-site-header a,.tp-site-header button').forEach(function(a){
      var txt=(a.textContent||'').trim().toLowerCase();
      if(txt==='log in'||txt==='sign up'){a.addEventListener('click',function(e){e.preventDefault();openModal()})}
    });
    $$('.rp-bottombar .js-signup').forEach(function(b){b.addEventListener('click',openModal)});
    $('#rp-save').addEventListener('click',openModal);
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
    $('#rp-dev-phone').addEventListener('click',function(){document.body.classList.add('rp-phone-mode');$('#rp-iframe').src=location.href});
    $('#rp-dev-exit').addEventListener('click',function(){document.body.classList.remove('rp-phone-mode')});
    setRole('guest');
    function openHashed(){
      if(location.hash==='#result'&&$('#rp-result').hidden)goResult('Lexington-Cliffbreakers Riverside, 700 W Riverside Blvd, Rockford, IL 61103, United States','New York, NY, United States');
    }
    openHashed();
    window.addEventListener('hashchange',openHashed);
    window.addEventListener('load',openHashed);
  });

  function showResult(){
    var p=$('#rp-places-page'); if(p)p.hidden=true;
    document.querySelector('main').style.display='none';
    $('#rp-result').hidden=false;
    document.body.classList.remove('tp-site-chrome--dark-hero');
    window.scrollTo({top:0});
    initMap();
  }
  function showPlaces(){
    $('#rp-result').hidden=true;
    document.querySelector('main').style.display='none';
    $('#rp-places-page').hidden=false;
    document.body.classList.remove('tp-site-chrome--dark-hero');
    window.scrollTo({top:0});
  }
  var SAMPLE={o:'Lexington-Cliffbreakers Riverside, 700 W Riverside Blvd, Rockford, IL 61103, United States',d:'New York, NY, United States'};
  function goResult(o,d){
    // the prototype carries one sample route — keep inputs and map consistent
    if($('#rp-origin'))$('#rp-origin').value=SAMPLE.o;
    if($('#rp-dest'))$('#rp-dest').value=SAMPLE.d;
    showResult();
  }
})();
