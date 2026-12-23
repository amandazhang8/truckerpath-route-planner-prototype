(function () {
  const board = document.querySelector('.tp-cam-board');
  if (!board) return;
  const state = document.querySelector('h1').textContent.split(' Traffic Cameras')[0].trim();
  const data = document.querySelector('#state-locations');
  const source = [...board.children];
  const sections = data ? JSON.parse(data.textContent).map(([road, n, names]) => {
    const node = board.querySelector('.tp-cam-state').cloneNode(true);
    const h = node.querySelector('h3');
    const old = source.find(s => s.querySelector('h3').textContent.trim()===road);
    h.replaceChildren(old ? old.querySelector('h3').cloneNode(true).childNodes[0] : document.createTextNode(road));
    const cta = node.querySelector('.js-join');
    cta.textContent = cta.dataset.title = 'See all '+n+' cameras';
    const grid = node.querySelector('.tp-cam-grid');
    const card = grid.firstElementChild;
    grid.replaceChildren(...names.map((name,i) => {
      const d = card.cloneNode(true);
      d.dataset.frame = ['city','west','farm'][i];
      const b = d.querySelector('.rp-cam-open'), save=d.querySelector('.js-save');
      b.dataset.place=name;
      delete b.dataset.displayName;
      delete save.dataset.displayName;
      d.querySelector('.rp-cam-place').textContent = d.querySelector('.rp-cam-meta b').textContent = name;
      Object.assign(save.dataset,{name, road, title:'Save '+name});
      save.querySelector('span').textContent='Save '+name;
      return d;
    }));
    return node;
  }) : source;
  const rows = sections.map(node=>{
    const road = node.querySelector('h3').textContent.trim(), a = node.querySelector('.js-join');
    const n = Number(((a ? a.textContent : node.textContent).match(/(\d+) cameras?/i)||[])[1]) || node.querySelectorAll('.rp-cam').length;
    if(n<=3 && a && node.querySelector('.tp-cam-grid')) a.remove();
    return {node,road,n};
  }).filter(r=>r.n>0).sort((a,b)=>b.n-a.n);
  const inter = rows.filter(r=>/^I-\d+$/i.test(r.road)), other = rows.filter(r=>!inter.includes(r));
  board.replaceChildren(...inter.slice(0,6).map(r=>r.node));
  document.querySelector('#camera-locations h2').textContent='Camera locations by highway';
  function directory(items, gated) {
    if (!items.length) return;
    const wrap=document.createElement('div'), toggle=document.createElement('button'), list=document.createElement('div');
    wrap.className='road-directory';
    toggle.type='button';
    toggle.id=gated?'all-interstates':'other-highways';
    list.id=toggle.id+'-list';
    toggle.setAttribute('aria-controls',list.id);
    list.hidden=true;
    wrap.append(toggle,list);
    board.append(wrap);
    let shown=10;
    const more=document.createElement('button');
    more.type='button';more.textContent='Show more highways';
    for(const {node,road,n} of items){
        const item=document.createElement('details'), label=document.createElement('summary');
        const name=document.createElement('strong'), count=document.createElement('span');
        name.textContent=road; count.textContent=n+(n===1?' camera':' cameras');
        label.append(name,count);
        item.append(label,node);
        item.ontoggle=()=>{if(item.open) board.querySelectorAll('details[open]').forEach(d=>{if(d!==item)d.open=false})};
        item.hidden=list.children.length>=shown;
        list.append(item);
      }
    if(shown<items.length) list.append(more);
    more.onclick=()=>{
      const first=shown;
      shown=Math.min(shown+10,items.length);
      for(let i=first;i<shown;i++)list.children[i].hidden=false;
      if(shown===items.length)more.remove();
      list.children[first].querySelector('summary').focus();
    };
    function paint(expand){
      list.hidden=!expand;
      toggle.setAttribute('aria-expanded',String(expand));
      toggle.textContent=gated?(expand?'Show fewer interstates':'Show all interstates'):'Other highways';
      if(!expand) list.querySelectorAll('details').forEach(d=>d.open=false);
    }
    paint(!gated && !inter.length);
    toggle.onclick=()=>{
      const guest=!['free','member'].includes(localStorage.getItem('rp-role'));
      if(!list.hidden || !gated || !guest){paint(list.hidden);return;}
      window.tpOpenJoin({
        title:'See all interstates in '+state,
        lede:'Sign in or create an account to see camera locations on '+(items.length===1?'the last interstate':('the remaining '+items.length+' interstates'))+'.',
        artSrc:'assets/planner/interstates.svg',
        footText:'No paid membership required.',
        href:'https://truckerpath.com/signup?utm_campaign=tpweb_cameras&utm_content=tpw_cameras_show_interstates&utm_term='+encodeURIComponent(state.toLowerCase().replace(/ /g,'-')),
        onDone(){
          if(!['free','member'].includes(localStorage.getItem('rp-role')))localStorage.setItem('rp-role','free');
          window.tpPaintAccount();
          document.querySelectorAll('.rp-cam-gate').forEach(el=>el.textContent='Watch in the app');
          paint(true);
          toggle.scrollIntoView({block:'center'});
          list.querySelector('summary').focus({preventScroll:true});
        }
      });
    };
    if(gated && new URLSearchParams(location.search).get('preview')==='interstates'){
      window.addEventListener('load',()=>{toggle.scrollIntoView({block:'center'});toggle.focus();toggle.click()});
    }
  }
  directory(inter.slice(6),true);
  directory(other,false);
})();
