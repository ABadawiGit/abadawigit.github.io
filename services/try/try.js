(() => {
  const root = document.documentElement, sec = document.getElementById('try'), $ = s => sec.querySelector(s), $$ = s => [...sec.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), KINDS = ['jewellery','fashion','food','beauty'], AR = /[\u0600-\u06FF]/, PHONE = '201008229777';
  const TX = {
    en:{title:'Type your brand. Watch it become a store.',text:'Ten seconds, no sign-up. This is how your shop could look and move.',name:'Your brand name',hint:'Type it here',sell:'What do you sell?',
      jewellery:'Jewellery',fashion:'Fashion',food:'Food',beauty:'Beauty',again:'Start over',want:'I want this store',share:'Copy my link',copied:'Link copied',play:'Your logo can move too',vh:'Walk through the whole store.',vp:"Real product pages, sizes and a working cart, on Shopify. Demo stores are locked, so ask me for the password and I'll send it to you.",va:'Ask for the password',vo:'I have it, open the store',
      ask:b=>'Hi Ahmed, can you send me the password for your demo store?'+(b?' My brand is '+b+'.':''),other:'عربي',brand:'Your Brand',group:'Change what you sell',
      line:{jewellery:'Made slowly, worn for good.',fashion:'Shape first. Everything else follows.',food:'Baked at six. Gone by noon.',beauty:'Skin that slept eight hours.'},
      msg:(b,k)=>`Hi Ahmed, I tried the store demo on your site. My brand is ${b||'not named yet'} and I sell ${k.toLowerCase()}. I'd like a store like this.`},
    ar:{title:'اكتب اسم محلك وشوفه وهو بيبقى متجر.',text:'عشر ثواني ومن غير تسجيل. كده ممكن يبقى شكل متجرك وحركته.',name:'اسم البراند',hint:'اكتبه هنا',sell:'بتبيع إيه؟',
      jewellery:'مجوهرات',fashion:'ملابس',food:'أكل ومخبوزات',beauty:'تجميل',again:'من الأول',want:'عايز متجر زي ده',share:'انسخ اللينك بتاعي',copied:'اللينك اتنسخ',play:'اللوجو بتاعك كمان ممكن يتحرك',vh:'اتفرج على المتجر كله.',vp:'صفحات المنتجات والمقاسات والسلة، كله شغال على شوبيفاي. متاجر الديمو بتبقى مقفولة، فاطلب مني الباسورد وأبعتهولك.',va:'اطلب الباسورد',vo:'معايا الباسورد، افتح المتجر',
      ask:b=>'أهلًا يا أحمد، ممكن تبعتلي باسورد متجر الديمو؟'+(b?' البراند بتاعي '+b+'.':''),other:'English',brand:'اسم محلك',group:'غيّر نوع البيع',
      line:{jewellery:'معمولة على مهل، وبتعيش معاك.',fashion:'القَصّة الأول، والباقي ييجي وراها.',food:'طالع من الفرن الساعة ستة، وبيخلص قبل الضهر.',beauty:'بشرة نامت تمن ساعات.'},
      msg:(b,k)=>`أهلًا يا أحمد، جربت المتجر اللي على موقعك. البراند بتاعي ${b||'لسه من غير اسم'} وببيع ${k}. عايز متجر زي ده.`}};
  const q = new URLSearchParams(location.search); let lang = q.get('lang')==='ar'?'ar':'en', world = 'studio', busy = null;
  const clean = v => (v||'').replace(/\s+/g,' ').trim().slice(0,24), brand = () => root.dataset.brand || TX[lang].brand;
  const emit = (n,d) => document.dispatchEvent(new CustomEvent(n,{detail:d}));

  function name(){
    const el = $('.try-name'), n = brand(), box = document.createElement('i'), sr = document.createElement('b'); el.textContent=''; el.dir = AR.test(n)?'rtl':'ltr';
    sr.className='sr-try'; sr.textContent=n; box.setAttribute('aria-hidden','true');
    (AR.test(n)?n.split(/(\s+)/):[...n]).forEach((c,i)=>{const s=document.createElement('span');s.textContent=/^\s+$/.test(c)?'\u00a0':c;s.style.setProperty('--i',i);box.append(s)});
    el.append(sr,box); fit();
  }
  function fit(){const el=$('.try-name'),b=el.querySelector('i');if(!b||!el.clientWidth)return;el.style.fontSize='100px';el.style.fontSize=Math.max(34,Math.min(100*el.clientWidth/(b.offsetWidth||1)*.97,innerHeight*.27))+'px'}
  const visit=document.getElementById('visit');
  function doors(){
    const u=new URL('https://badawi-demo-ar7ee0e4.myshopify.com/');if(root.dataset.brand)u.searchParams.set('brand',root.dataset.brand);if(world!=='studio')u.searchParams.set('world',world);
    visit.querySelectorAll('[data-store]').forEach(a=>a.href=u.href);visit.querySelector('[data-pass]').href='https://wa.me/'+PHONE+'?text='+encodeURIComponent(TX[lang].ask(root.dataset.brand));
  }
  function paint(){
    const t=TX[lang]; sec.lang=lang; sec.dir=lang==='ar'?'rtl':'ltr';
    [...$$('[data-t]'),...visit.querySelectorAll('[data-t]')].forEach(e=>e.textContent=t[e.dataset.t]); visit.lang=lang; visit.dir=sec.dir; doors(); $('#try-brand').placeholder=t.hint; $('.try-bar').setAttribute('aria-label',t.group);
    $('.try-obj').dataset.fallback=t.brand; sec.dataset.world=world;
    $('.try-start').hidden=world!=='studio'; $('.try-shop').hidden=$('.try-bar').hidden=world==='studio';
    $$('.try-bar [data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===world));
    if(world!=='studio'){$('.try-end p').textContent=t.line[world];$('.try-act a').href=`https://wa.me/${PHONE}?text=${encodeURIComponent(t.msg(root.dataset.brand,t[world]))}`;name()}
  }
  function go(w,from){
    if(w===world)return; busy?.cancel(); const r=sec.getBoundingClientRect(),b=from?.getBoundingClientRect(),x=b?b.left+b.width/2-r.left:r.width/2,y=b?b.top+b.height/2-r.top:r.height/2;
    const swap=()=>{world=root.dataset.world=w;paint();emit('demo:world',{world:w})};
    if(calm.matches||!from){swap()}
    else{
      const f=document.createElement('div');f.className='try-flood';f.style.background=getComputedStyle(sec).backgroundColor;swap();
      // the old colour stays underneath while the new one opens out from the button
      sec.style.background=f.style.background;f.style.background='var(--tbg)';sec.prepend(f);
      const R=Math.hypot(r.width,r.height)*1.1,at=`${x}px ${y}px`,p=a=>{const c=.42*a;return`polygon(${[[-c,-a],[c,-a],[a,-c],[a,c],[c,a],[-c,a],[-a,c],[-a,-c]].map(([i,j])=>`${x+i}px ${y+j}px`)})`};
      const F={jewellery:[p(0),p(R)],fashion:['inset(0 100% 0 0)','inset(0 0 0 0)'],food:[`circle(0px at ${at})`,`circle(${R}px at ${at})`],beauty:[`ellipse(0px 0px at ${at})`,`ellipse(${R}px ${R*1.2}px at ${at})`],studio:['inset(0 0 100% 0)','inset(0 0 0 0)']}[w];
      busy=f.animate({clipPath:F},{duration:w==='fashion'?700:1000,easing:'cubic-bezier(.6,0,.15,1)'});
      const end=()=>{f.remove();sec.style.background=''};busy.onfinish=end;busy.oncancel=end;
    }
    $('.sr-try[role=status]').textContent=w==='studio'?TX[lang].title:`${brand()}, ${TX[lang][w]}`;
    if(from)(w==='studio'?$('#try-brand'):$(`.try-bar [data-k=${w}]`)).focus({preventScroll:true});
  }
  $('.try-form').addEventListener('submit',e=>{e.preventDefault();const b=e.submitter;if(b?.dataset.k)go(b.dataset.k,b)});
  $('#try-brand').addEventListener('input',e=>{const n=clean(e.target.value);if(n)root.dataset.brand=n;else delete root.dataset.brand;doors();emit('demo:brand')});
  $('.try-bar').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(b.dataset.k||'studio',b)});
  $$('.try-kinds button').forEach(b=>{b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&emit('demo:peek',b.dataset.k));b.addEventListener('pointerleave',()=>emit('demo:peek',null))});
  $('.try-lang').addEventListener('click',()=>{lang=lang==='en'?'ar':'en';paint();emit('demo:brand')});
  $('[data-t=share]').addEventListener('click',async e=>{const b=e.currentTarget,u=new URL(location.pathname,location.origin);u.searchParams.set('brand',root.dataset.brand||'');u.searchParams.set('world',world);if(lang==='ar')u.searchParams.set('lang','ar');
    try{await navigator.clipboard.writeText(u.href);b.textContent=TX[lang].copied}catch(x){prompt('',u.href)}setTimeout(()=>b.textContent=TX[lang].share,1800)});
  addEventListener('resize',fit); document.fonts.addEventListener?.('loadingdone',fit);

  /* personal link: ?brand=Layla&world=food&lang=ar */
  const n=clean(q.get('brand')); if(n){root.dataset.brand=n;$('#try-brand').value=n}
  const w=q.get('world'),personal=KINDS.includes(w); root.dataset.world=world=personal?w:'studio'; paint();
  if(personal||n){const jump=()=>sec.scrollIntoView({behavior:'instant'});jump();addEventListener('load',jump,{once:true})}

  /* the 3D code loads only when the section is close */
  const near=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){near.disconnect();const s=document.createElement('script');s.src='try/object.js?v=defbb442';document.body.append(s)}},{rootMargin:'700px'});near.observe(sec);
})();
