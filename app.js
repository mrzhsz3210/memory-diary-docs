'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const paths = {
    arrow:'M4 12h16m-6-6 6 6-6 6', right:'m9 6 6 6-6 6', down:'m6 9 6 6 6-6',
    external:'M6 18 18 6M6 6h12v12',
    search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.2 5.3L21 21',
    download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
    menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M5 19 19 5',
    moon:'M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
    book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15m5-17v7l2-2 1.8 1.6V4',
    terminal:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2Zm2 5 3 3-3 3m6 0h4',
    sliders:'M3 5h4m4 0h10M3 12h11m4 0h3M3 19h4m4 0h10M7 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm-7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z',
    photo:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 3 3 5-6 5 6M8 7h.3',
    link:'M10 13a4.5 4.5 0 0 0 6.5 0l4-4A4.5 4.5 0 0 0 14 2.7L11.6 5M14 11a4.5 4.5 0 0 0-6.5 0l-4 4a4.5 4.5 0 0 0 6.5 6.3l2.4-2.3',
    puzzle:'M3 4h6a3 3 0 1 1 6 0h5v6a3 3 0 1 0 0 6v5h-6a3 3 0 1 0-6 0H3v-6a3 3 0 1 0 0-6Z',
    pen:'m4 15 12-12a3.5 3.5 0 0 1 5 5L9 20l-6 1Zm9-9 5 5',
    restore:'M3 4v6h6M3 10a9 9 0 1 1 1.5 7M12 7v5l3 2',
    copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM15 5q0-2-2-2H5q-2 0-2 2v8q0 2 2 2',
    check:'M4 12l5 5L20 6',
    github:'M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.11.67-3.77-1.32-3.77-1.32-.51-1.29-1.25-1.63-1.25-1.63-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.49-.28-5.1-1.24-5.1-5.53 0-1.22.43-2.22 1.15-3-.12-.29-.5-1.43.11-2.97 0 0 .94-.3 3.08 1.15a10.65 10.65 0 0 1 5.62 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.97.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.24-5.11 5.52.4.34.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z'
  };
  function icon(name) {
    const paint = name==='github' ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"';
    return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" ${paint}><path d="${paths[name]}"/></svg>`;
  }
  $$('[data-icon]').forEach(el => { el.outerHTML=icon(el.dataset.icon); });
  if (navigator.platform.includes('Mac')) $('kbd').textContent='⌘ K';
  const theme = $('#theme');
  function updateTheme() {
    const dark=document.documentElement.dataset.scheme==='dark';
    theme.innerHTML=icon(dark?'sun':'moon');
    theme.title=dark?'切换日间模式':'切换夜间模式';
    theme.setAttribute('aria-label',theme.title);
  }
  theme.onclick=()=>{
    const el=document.documentElement;
    el.dataset.scheme=el.dataset.scheme==='dark'?'light':'dark';
    try { localStorage.setItem('diary-scheme',el.dataset.scheme); } catch {}
    updateTheme();
  };
  updateTheme();

  const groups=[
    ['使用指南',['start','commands','writing','reader','binding']],
    ['管理员手册',['install','settings','privacy','storage','trouble']],
    ['开发与联动',['coexistence','external','philosophy']],
    ['关于项目',['releases','contribute','feedback','disclaimer']]
  ];
  const pages=new Map(diaryPages.map(p=>[p.id,p]));
  const order=groups.flatMap(g=>g[1]);
  const catalog={id:'catalog',title:'全部文档',intro:'选择一篇教程，或用搜索框查找指令、配置键和问题。',sections:[]};
  for (const [name,ids] of groups) {
    const links=ids.map(id=>{
      const p=pages.get(id);
      p.group=name;
      return `<li><a href="#${id}">${p.title}</a><p>${p.intro}</p></li>`;
    });
    catalog.sections.push({id:ids[0],title:name,body:`<ul class="catalog">${links.join('')}</ul>`});
  }
  pages.set('catalog',catalog);

  // Previous public URLs, including the compatibility link in the plugin README.
  const aliases={
    guide:'start','admin/install':'install','admin/sop':'install/checklist',
    'admin/mechanics':'writing','admin/commands':'commands','admin/webui':'reader',
    'admin/config':'coexistence/recommendations','admin/illustration':'writing/illustration',
    'admin/annotation':'writing/margins','admin/external-api':'external','admin/privacy':'privacy',
    'admin/storage':'storage','admin/architecture':'philosophy/mechanics',
    'admin/troubleshooting':'trouble','admin/feedback':'feedback',admin:'install'
  };
  const home=$('#home'), docs=$('#docs'), article=$('#article'), side=$('#sidebar'), outline=$('#outline');
  side.innerHTML='<a href="#catalog">全部文档</a>'+groups.map(([name,ids])=>
    `<h3>${name}</h3>`+ids.map(id=>`<a href="#${id}">${pages.get(id).title}${id==='binding'?'<small>预览</small>':''}</a>`).join('')
  ).join('');
  const release='<a href="https://github.com/mrzhsz3210/astrbot_plugin_memory_diary/releases/latest">GitHub Releases</a>';
  let active, sections=[], toc=[], lastSection;
  function render(p) {
    const idx=order.indexOf(p.id);
    function turn(id,label) {
      return id?`<a href="#${id}"><small>${label}</small>${pages.get(id).title}</a>`:'<span></span>';
    }
    const preview=['binding','settings','commands'].includes(p.id)
      ? `<aside class="preview"><b>v0.8.0 预览</b>　QQ 双向绑定与群接续为预览功能，下载版本以 ${release} 为准。</aside>` : '';
    article.dataset.page=p.id;
    article.innerHTML=`<div class="crumb"><a href="#home">首页</a>${icon('right')}<a href="#catalog">${p.group||'文档'}</a></div>
      <h1>${p.title}</h1><p class="lead">${p.intro}</p>${preview}
      ${p.sections.map(s=>`<section id="part-${s.id}" tabindex="-1">
        <h2>${s.title}<a class="anchor" aria-label="链接到${s.title}" href="#${p.id}/${s.id}">${icon('link')}</a></h2>
        ${s.body}</section>`).join('')}
      <nav class="turn" aria-label="翻页">${turn(order[idx-1],'← 上一篇')}${turn(order[idx+1],'下一篇 →')}</nav>`;
    for(const block of $$('article pre')) {
      const button=document.createElement('button');
      button.className='copy';
      button.innerHTML=icon('copy')+'复制';
      button.setAttribute('aria-label','复制 '+block.textContent.trim().slice(0,36));
      block.append(button);
    }
    for(const a of $$('#sidebar a')) {
      if(a.hash==='#'+p.id) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    const current=$('#sidebar [aria-current]');
    if(current) side.scrollTop=current.offsetTop-side.clientHeight/2;
    outline.innerHTML=`<h3>本页目录</h3>`+p.sections.map(s=>
      `<a href="#${p.id}/${s.id}">${s.title}</a>`).join('')+`<a class="to-top" href="#${p.id}">↑ 回到顶部</a>`;
    sections=$$('article section');
    toc=$$('#outline a:not(.to-top)');
    lastSection=null;
  }
  function followScroll() {
    if(!sections.length||docs.hidden) return;
    let i=0;
    const threshold=$('.bar').offsetHeight+$('.mini-bar').offsetHeight+42;
    sections.forEach((s,index)=>{ if(s.getBoundingClientRect().top<=threshold) i=index; });
    if(lastSection===i) return;
    lastSection=i;
    toc.forEach((el,j)=>j===i?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current'));
    const chosen=toc[i];
    if(chosen.offsetTop<outline.scrollTop || chosen.offsetTop+chosen.offsetHeight>outline.scrollTop+outline.clientHeight)
      outline.scrollTop=chosen.offsetTop-outline.clientHeight/2;
  }
  let frame;
  function scheduleScroll() {
    if(!frame) frame=requestAnimationFrame(()=>{frame=null; followScroll();});
  }
  window.addEventListener('scroll',scheduleScroll,{passive:true});
  window.addEventListener('resize',scheduleScroll);
  function navigate(){
    const raw=location.hash.slice(1).replace(/^\/|\/$/g,'');
    const route=Object.hasOwn(aliases,raw)?aliases[raw]:raw;
    const [id,part,spot]=route.split('/');
    const p=pages.get(id);
    if(raw!==route) history.replaceState(null,'','#'+route);
    home.hidden=!!p;
    docs.hidden=!p;
    if(p && active!==id) render(p);
    active=id;
    document.title=p?p.title+' · 记忆日记':'记忆日记 · AstrBot 插件文档';
    const topId=p?(id==='commands'?'commands':p.group===groups[0][0]?'start':id==='releases'?'releases':
      ['管理员手册','开发与联动'].includes(p.group)?'install':''):'home';
    for(const a of $$('.top-links a')) {
      if(a.hash==='#'+topId) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    }
    $$('.matched').forEach(el=>el.classList.remove('matched'));
    const section=p&&part&&document.getElementById('part-'+part);
    const detail=section&&spot&&[...section.querySelectorAll('tr,pre')].find(el=>el.dataset.spot===spot);
    const focus=detail||section;
    if(detail) detail.classList.add('matched');
    if(focus) {
      section.focus({preventScroll:true});
      focus.scrollIntoView({block:'start'});
    } else {
      window.scrollTo(0,0);
      if(raw) $('#main').focus({preventScroll:true});
    }
    scheduleScroll();
  }

  // Index the same HTML the reader sees. Rows and copyable commands can be linked directly.
  const index=[];
  const normalize=t=>t.normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
  for(const p of diaryPages) {
    for(const s of p.sections) {
      const wrap=document.createElement('div');
      wrap.innerHTML=s.body;
      const pieces=[...wrap.querySelectorAll('tr,pre')];
      pieces.forEach((el,i)=>{el.dataset.spot='i'+(i+1);});
      s.body=wrap.innerHTML;
      const base=`#${p.id}/${s.id}`;
      const plain=el=>[...el.childNodes].map(n=>n.textContent.trim()).filter(Boolean).join(' ').replace(/\s+/g,' ');
      const specific=pieces.filter(el=>el.tagName==='PRE'||el.querySelector('td'));
      index.push({page:p,title:s.title,body:plain(wrap),intro:p.sections[0]===s?p.intro:'',href:base,details:specific.map(el=>({
        text:plain(el),href:base+'/'+el.dataset.spot,command:el.tagName==='PRE'
      }))});
    }
  }

  const search=$('#search'), input=$('#search input'), list=$('#results'), status=$('#status'), drawer=$('#drawer');
  function openSearch() {
    if(drawer.open) drawer.close();
    if(!search.open) search.showModal();
    input.value='';
    find();
    input.focus();
  }
  function openMenu(contents=false) {
    $('#drawer-title').textContent=contents?'本页目录':'文档目录';
    $('#drawer nav').innerHTML=contents?outline.innerHTML:'<a href="#home">首页</a>'+side.innerHTML;
    drawer.showModal();
    const activeLink=$('#drawer [aria-current]');
    if(activeLink) activeLink.scrollIntoView({block:'nearest'});
  }
  $$('.open-search').forEach(b=>b.onclick=openSearch);
  $$('.open-nav').forEach(b=>b.onclick=()=>openMenu());
  $('#open-toc').onclick=()=>openMenu(true);
  $$('dialog').forEach(d=>{
    d.querySelector('.close').onclick=()=>d.close();
    d.addEventListener('click',e=>{if(e.target===d) {
      const r=d.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) d.close();
    }});
  });
  let selected=0;
  function select(i,scroll=false) {
    if(!list.children.length){ input.removeAttribute('aria-activedescendant'); return; }
    list.children[selected]?.setAttribute('aria-selected','false');
    selected=(i+list.children.length)%list.children.length;
    const el=list.children[selected];
    el.setAttribute('aria-selected','true');
    input.setAttribute('aria-activedescendant',el.id);
    if(scroll) el.scrollIntoView({block:'nearest'});
  }
  function find(){
    const q=normalize(input.value);
    const terms=q.split(' ').filter(Boolean);
    const featured=['#start/first','#commands/write','#binding/bind-steps','#settings/watch','#storage/recover'];
    const hits=[];
    for(const entry of index) {
      const {title,page,body,href,details}=entry;
      const heading=normalize(page.title+' '+title);
      const text=normalize(body+' '+entry.intro);
      if(!q) {
        if(featured.includes(href)) hits.push({...entry,score:-featured.indexOf(href)});
        continue;
      }
      if(!terms.every(t=>heading.includes(t)||text.includes(t))) continue;
      const detail=details.find(d=>normalize(d.text)===q)||
        details.find(d=>terms.every(t=>normalize(d.text).includes(t)));
      const exact=detail&&normalize(detail.text)===q;
      const score=(exact?180:0)+(normalize(page.title)===q?70:0)+(heading.includes(q)?48:0)+
        (detail?40:0)+(text.includes(q)?18:0)+(page.id==='commands'&&q.startsWith('/')?26:0)+
        (page.id==='binding'&&q.includes('绑定')?20:0);
      const excerpt=entry.intro&&normalize(entry.intro).includes(q)&&!normalize(body).includes(q)?entry.intro:body;
      hits.push({...entry,score,body:detail?.text||excerpt,href:detail?.href||href});
    }
    hits.sort((a,b)=>b.score-a.score);
    status.textContent=q?(hits.length?`找到 ${hits.length} 个相关章节`:'没有匹配的章节。试试减少关键词，或用指令名称搜索。'):'常用章节';
    list.replaceChildren();
    hits.forEach(({title,page,body,href},i)=>{
      const a=document.createElement('a');
      a.href=href; a.id='result-'+i; a.setAttribute('role','option'); a.setAttribute('aria-selected','false');
      const titleEl=document.createElement('b');
      titleEl.textContent=page.title+'  /  '+title;
      const excerpt=document.createElement('span');
      const pos=Math.max(0,normalize(body).indexOf(terms[0]||'')-18);
      const snippet=(pos?'…':'')+body.slice(pos,pos+95);
      const start=q?snippet.toLowerCase().indexOf(q):-1;
      if(start>=0){
        const mark=document.createElement('mark');
        mark.textContent=snippet.slice(start,start+q.length);
        excerpt.append(snippet.slice(0,start),mark,snippet.slice(start+q.length));
      } else excerpt.textContent=snippet;
      a.append(titleEl,excerpt);
      a.addEventListener('pointermove',()=>select(i));
      list.append(a);
    });
    list.scrollTop=0;
    select(0);
  }
  input.oninput=find;
  document.addEventListener('keydown',e=>{
    if(e.isComposing) return;
    if(e.key==='Escape'&&search.open){e.preventDefault();search.close();return;}
    if(((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!search.open&&!e.altKey&&!e.ctrlKey&&!e.metaKey)){
      e.preventDefault(); if(!search.open) openSearch(); return;
    }
    if(!search.open||e.target!==input) return;
    if(e.key==='Enter') {e.preventDefault(); list.children[selected]?.click();}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();select(selected+(e.key==='ArrowDown'?1:-1),true);}
  });

  let timer;
  async function copy(button) {
    const code=button.parentElement.querySelector('code');
    const value=code.textContent.trim();
    let done=false;
    try {await navigator.clipboard.writeText(value);done=true;} catch {
      const sel=window.getSelection();
      sel.selectAllChildren(code);
      try { done=document.execCommand('copy'); } catch {}
      if(done) sel.removeAllRanges();
    }
    $('#toast').textContent=done?'已复制到剪贴板':'请长按或按 Ctrl+C 复制选中的文字';
    clearTimeout(timer);
    timer=setTimeout(()=>$('#toast').textContent='',2400);
    if(done) {
      button.innerHTML=icon('check')+'已复制';
      setTimeout(()=>button.innerHTML=icon('copy')+'复制',1700);
    }
  }
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.copy');
    if(btn){copy(btn);return;}
    const a=e.target.closest('a[href^="#"]');
    if(!a||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey) return;
    const target=a.getAttribute('href');
    if(target==='#main') { e.preventDefault();$('#main').focus();return; }
    a.closest('dialog')?.close();
    if(location.hash===target){e.preventDefault();navigate();}
    $('#toast').textContent='';
  });
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  window.addEventListener('hashchange',navigate);
  navigate();
})();
