import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpLeft, ArrowUpRight, ArrowDown, Menu, X, Plus, Pencil, Trash2, LayoutDashboard, FolderOpen, Settings, Eye, Globe2, Sparkles, BookOpen, Layers3, MessageCircle, Mail, Instagram, Facebook, Check, ImagePlus, Users } from 'lucide-react';
import './styles.css';
import brandSymbol from './hero-logo.svg';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = SUPABASE_URL && SUPABASE_ANON_KEY ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const initialProjects = [
  { id: 1, title: 'Chemistry Revision — Al-Abakera', arTitle: 'مراجعات الكيمياء — منصة العباقرة', category: 'Educational Books', arCategory: 'كتب وملازم تعليمية', subject: 'الكيمياء', year: '2025–2026', color: '#ff7417', type: 'book', description: 'Educational book design and page layout for chemistry revision content with clear hierarchy and structured learning pages.', arDescription: 'تصميم وتنسيق محتوى مراجعات الكيمياء ضمن أعمال منصة العباقرة، مع تنظيم الصفحات وتوضيح تسلسل المعلومات.', featured: true },
  { id: 2, title: 'Chemistry with Mr. Fouad Qarqar', arTitle: 'كيمياء — مستر فؤاد قرقر', category: 'Book Design & Layout', arCategory: 'تصميم وتنسيق كتب', subject: 'الكيمياء', year: '2025–2026', color: '#244ca8', type: 'editorial', description: 'Book and revision-material design for chemistry education, balancing dense information with readable page composition.', arDescription: 'تصميم وتنسيق كتب ومراجعات مادة الكيمياء، مع الاهتمام بوضوح المحتوى وسهولة متابعة الصفحة.', featured: true },
  { id: 3, title: 'English Revision — Omar El-Sebki', arTitle: 'مراجعات اللغة الإنجليزية — عمر السبكي', category: 'English Educational Content', arCategory: 'محتوى تعليمي إنجليزي', subject: 'اللغة الإنجليزية', year: '2025–2026', color: '#f0a33b', type: 'book', description: 'English passages and revision sheets designed to keep lessons, practice and key information organized.', arDescription: 'تصميم كتاب قطع اللغة الإنجليزية وشيتات المراجعة، مع تنظيم المحتوى والتدريبات بشكل واضح.', featured: true },
  { id: 4, title: 'History — Mohamed Yasser', arTitle: 'تاريخ — مستر محمد ياسر', category: 'Educational Layout', arCategory: 'تنسيق تعليمي', subject: 'التاريخ', year: '2025–2026', color: '#c45d26', type: 'editorial', description: 'Educational layout for history content, turning lesson material into a structured and easy-to-review format.', arDescription: 'تنسيق محتوى تعليمي لمادة التاريخ، مع تقسيم الدروس وترتيب المعلومات لتسهيل المراجعة.', featured: true },
  { id: 5, title: 'Statistics — Dr. Morad El-Araby', arTitle: 'إحصاء — د. مراد العربي', category: 'Educational Books', arCategory: 'كتب تعليمية', subject: 'الإحصاء', year: '2025–2026', color: '#3b64bd', type: 'book', description: 'Educational book formatting for statistics, with attention to hierarchy, examples and page consistency.', arDescription: 'تنسيق كتب ومحتوى مادة الإحصاء، مع مراعاة ترتيب الشرح والأمثلة واتساق شكل الصفحات.', featured: false },
  { id: 6, title: 'Teacher Posters & Visual Materials', arTitle: 'بوسترات ومطبوعات تعليمية للمدرسين', category: 'Posters & Social Design', arCategory: 'بوسترات وتصميم سوشيال', subject: 'تصميمات متنوعة', year: '2025–2026', color: '#e66b19', type: 'poster', description: 'Promotional and educational visuals for teachers, including social posts and A3 curriculum-summary posters.', arDescription: 'تصميم بوستات للمدرسين ومطبوعات تعليمية بمقاس A3 لتلخيص أجزاء من المنهج بصورة بصرية مباشرة.', featured: false },
  { id: 7, title: 'Teacher Logos & Identity', arTitle: 'لوجوهات وهويات بصرية للمدرسين', category: 'Brand Identity', arCategory: 'شعارات وهوية بصرية', subject: 'هوية بصرية', year: '2025–2026', color: '#8d67d8', type: 'identity', description: 'Teacher-focused logos and visual identity elements designed for consistent use across educational materials.', arDescription: 'تصميم لوجوهات وعناصر هوية بصرية للمدرسين لاستخدامها بشكل متناسق على الملازم والمطبوعات والمحتوى الرقمي.', featured: false }
];


const defaultContent = {
  processSteps: [
    {titleAr:'استلام المحتوى وفهم المطلوب',titleEn:'Brief & content',textAr:'بنستلم المحتوى ونتعرف على طبيعة المشروع والمرحلة التعليمية واحتياجات المدرس.',textEn:'We review the content, audience, educational stage and project requirements.'},
    {titleAr:'تحديد الفكرة والاتجاه البصري',titleEn:'Creative direction',textAr:'بنحدد أسلوب التصميم والألوان والخطوط وطريقة تنظيم المعلومات.',textEn:'We define the visual direction, color palette, typography and content structure.'},
    {titleAr:'التصميم والمراجعة',titleEn:'Design & review',textAr:'بننفذ التصميم ونراجع التفاصيل والتعديلات المطلوبة قبل الاعتماد.',textEn:'We design the pages and refine the details through review and feedback.'},
    {titleAr:'التجهيز والتسليم',titleEn:'Final preparation',textAr:'بنجهز الملفات بالمواصفات المطلوبة ونسلم النسخة النهائية.',textEn:'We prepare the final files to the required specifications and deliver them.'}
  ],
  partners: [
    {nameAr:'مستر فؤاد قرقر',nameEn:'Mr. Fouad Qarqar',subjectAr:'كيمياء',subjectEn:'Chemistry',projects:'',pages:'',imageUrl:''},
    {nameAr:'مستر أحمد حمدي',nameEn:'Mr. Ahmed Hamdy',subjectAr:'كيمياء',subjectEn:'Chemistry',projects:'',pages:'',imageUrl:''},
    {nameAr:'مستر كارولوس عبدالمسيح',nameEn:'Mr. Karolos Abdelmasih',subjectAr:'كيمياء',subjectEn:'Chemistry',projects:'',pages:'',imageUrl:''},
    {nameAr:'مستر محمد الجارحي',nameEn:'Mr. Mohamed El-Garhy',subjectAr:'تاريخ',subjectEn:'History',projects:'',pages:'',imageUrl:''}
  ],
  reviews: []
};

const copy = {
  en: {
    nav: ['About', 'Numbers', 'Services', 'Work', 'Contact'],
    eyebrow: 'GRAPHIC DESIGNER · EDUCATIONAL & EDITORIAL DESIGN',
    headline: 'Making learning\n look clearer.',
    intro: 'I design educational books, revision sheets and visual content that turn information into a clear, engaging experience.',
    work: 'Selected work', workSub: 'A closer look at educational design, editorial layouts and visual communication for teachers.',
    about: 'Design with purpose. Pages with clarity.',
    aboutText: 'I’m Hadeer Ibrahim, a graphic designer based in Cairo. Since 2023, I’ve focused on designing and formatting educational books and revision materials, creating teacher visuals and building clear visual systems for learning content.',
    services: 'What I create', servicesSub: 'From complete educational books to the visual details that support a teacher’s identity.',
    contact: 'Have an educational project in mind?', contactSub: 'Tell me what you’re working on, and let’s shape it into a clear visual experience.',
    cta: 'Start a project', view: 'Explore work', all: 'All work', books: 'Books & Layout', identity: 'Identity', social: 'Posters & Social',
    footer: 'Educational design, made with care.', admin: 'Dashboard', language: 'العربية',
    statPages: 'Pages designed & formatted', statExp: 'Years of experience', statFocus: 'Creative focus',
    service1: 'Educational books & booklets', service1d: 'Cover design, interior page layout, formatting and educational illustrations.',
    service2: 'Teacher social media designs', service2d: 'Promotional posters, announcements and visual content for teachers.',
    service3: 'Educational posters', service3d: 'A3 posters and visual summaries that bring curriculum information together.',
    service4: 'Teacher identity & print design', service4d: 'Teacher logos, certificates, menus, catalogs and magazines.',
    clients: 'Our partners', clientsSub: 'A selection of the teachers and educational teams behind our work.', process: 'How we work', processSub: 'A clear process from receiving the content to delivering the final files.', printTitle: 'From design to print', printSub: 'The details on screen, brought to life in the printed book.', reviews: 'Kind words', reviewsSub: 'What our clients say about working together.'
  },
  ar: {
    nav: ['عن هدير', 'أرقامنا', 'خدماتنا', 'الأعمال', 'تواصل'],
    eyebrow: 'مصممة جرافيك · تصميم تعليمي وتنسيق تحريري',
    headline: 'بنحوّل المعلومة\nلتجربة تتشاف.',
    intro: 'بصمّم الكتب والملازم التعليمية وشيتات المراجعة والمحتوى البصري للمدرسين؛ من أول الغلاف لآخر صفحة.',
    work: 'من أعمالي', workSub: 'نماذج من شغل تصميم الكتب والملازم والتنسيق التحريري والتواصل البصري للمدرسين.',
    about: 'تصميم له هدف.. وصفحات مريحة للعين.',
    aboutText: 'أنا هدير إبراهيم، مصممة جرافيك من القاهرة. بدأت رحلتي في المجال سنة 2023، ومتخصصة في تصميم وتنسيق الكتب والملازم التعليمية وشيتات المراجعة، بالإضافة لتصميم البوسترات والمحتوى البصري والهويات الخاصة بالمدرسين. بهتم إن كل صفحة تكون واضحة ومنظمة وتساعد الطالب يوصل للمعلومة بسهولة.',
    services: 'بقدّم إيه؟', servicesSub: 'من تصميم الملزمة بالكامل، للتفاصيل البصرية اللي بتكمّل هوية المدرس.',
    contact: 'عندك مشروع تعليمي؟', contactSub: 'احكيلي عن فكرتك واحتياجك، ونحوّل المحتوى لتجربة بصرية واضحة ومميزة.',
    cta: 'ابدأ مشروعك', view: 'استعرضي الأعمال', all: 'كل الأعمال', books: 'كتب وملازم', identity: 'هوية بصرية', social: 'بوسترات وسوشيال',
    footer: 'تصميم تعليمي باهتمام بالتفاصيل.', admin: 'لوحة التحكم', language: 'English',
    statPages: 'صفحة تصميم وتنسيق', statExp: 'سنوات خبرة', statFocus: 'تخصص وإبداع',
    service1: 'تصميم الكتب والملازم', service1d: 'تصميم الغلاف، وتنسيق الصفحات الداخلية، وإخراج المحتوى والرسومات التعليمية.',
    service2: 'تصميم سوشيال ميديا للمدرسين', service2d: 'بوسترات إعلانية، وإعلانات المراجعات، ومحتوى بصري للمدرسين.',
    service3: 'بوسترات تعليمية', service3d: 'بوسترات A3 وملخصات بصرية تجمع أهم أجزاء المنهج في تصميم واضح.',
    service4: 'هويات بصرية ومطبوعات', service4d: 'لوجوهات المدرسين، والشهادات، والمنيوهات، والكتالوجات والمجلات.',
    clients: 'شركاء النجاح', clientsSub: 'مجموعة من المدرسين والجهات التعليمية اللي تشرفنا بالتعاون معاهم.', process: 'طريقة العمل', processSub: 'خطوات واضحة من استلام المحتوى لحد تسليم الملفات النهائية.', printTitle: 'من التصميم للطباعة', printSub: 'تفاصيل التصميم على الشاشة وهي بتتحول لكتاب مطبوع على أرض الواقع.', reviews: 'قالوا عن شغلنا', reviewsSub: 'آراء وتجارب العملاء في التعاون وتنفيذ المشاريع.'
  }
};

function App() {
  const [lang, setLang] = useState('ar');
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [dbReady, setDbReady] = useState(false);
  const [siteSettings, setSiteSettings] = useState({...defaultContent, whatsapp:'', email:'', instagram:'', facebook:'', statPages:'6,324', statClients:'26', statSubjects:'11', statProjects:'275', subjectPages:[], heroTitleAr:'', heroTitleEn:'', introAr:'', introEn:'', aboutTitleAr:'', aboutTitleEn:'', aboutTextAr:'', aboutTextEn:'', contactTitleAr:'', contactTitleEn:'', contactTextAr:'', contactTextEn:'', collaborationsAr:'', collaborationsEn:'', service1Ar:'',service1En:'',service1dAr:'',service1dEn:'',service2Ar:'',service2En:'',service2dAr:'',service2dEn:'',service3Ar:'',service3En:'',service3dAr:'',service3dEn:'',service4Ar:'',service4En:'',service4dAr:'',service4dEn:'' });
  useEffect(() => {
    if (!supabase) { setAuthReady(true); return; }
    supabase.auth.getSession().then(({data}) => { setSession(data.session); setAuthReady(true); });
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!supabase) return;
    (async () => {
      const {data,error} = await supabase.from('projects').select('*').order('created_at', {ascending:true});
      if (!error && data) { if (data.length) setProjects(data); setDbReady(true); }
      const settings = await supabase.from('site_settings').select('value').eq('id','main').maybeSingle();
      if (settings.data?.value) setSiteSettings(v=>({...v,...settings.data.value, ...Object.fromEntries(Object.entries(defaultContent).map(([k,val])=>[k,settings.data.value[k] ?? val]))}));
    })();
  }, []);
  const [page, setPage] = useState('site');
  const [projects, setProjects] = useState(() => { try { return JSON.parse(localStorage.getItem('hadeer-projects-v2')) || initialProjects; } catch { return initialProjects; } });
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = copy[lang]; const rtl = lang === 'ar';
  const content = { headline: rtl?(siteSettings.heroTitleAr||t.headline):(siteSettings.heroTitleEn||t.headline), intro:rtl?(siteSettings.introAr||t.intro):(siteSettings.introEn||t.intro), about:rtl?(siteSettings.aboutTitleAr||t.about):(siteSettings.aboutTitleEn||t.about), aboutText:rtl?(siteSettings.aboutTextAr||t.aboutText):(siteSettings.aboutTextEn||t.aboutText), contact:rtl?(siteSettings.contactTitleAr||t.contact):(siteSettings.contactTitleEn||t.contact), contactText:rtl?(siteSettings.contactTextAr||t.contactSub):(siteSettings.contactTextEn||t.contactSub), service1:rtl?(siteSettings.service1Ar||t.service1):(siteSettings.service1En||t.service1), service1d:rtl?(siteSettings.service1dAr||t.service1d):(siteSettings.service1dEn||t.service1d), service2:rtl?(siteSettings.service2Ar||t.service2):(siteSettings.service2En||t.service2), service2d:rtl?(siteSettings.service2dAr||t.service2d):(siteSettings.service2dEn||t.service2d), service3:rtl?(siteSettings.service3Ar||t.service3):(siteSettings.service3En||t.service3), service3d:rtl?(siteSettings.service3dAr||t.service3d):(siteSettings.service3dEn||t.service3d), service4:rtl?(siteSettings.service4Ar||t.service4):(siteSettings.service4En||t.service4), service4d:rtl?(siteSettings.service4dAr||t.service4d):(siteSettings.service4dEn||t.service4d) };
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal, .project-card, .service-card, .stat-card');
    if (!('IntersectionObserver' in window)) { nodes.forEach(n=>n.classList.add('visible')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);} }), {threshold:.12});
    nodes.forEach(n=>io.observe(n)); return ()=>io.disconnect();
  }, [page, lang, filter]);
  const shown = useMemo(() => projects.filter(p => filter === 'all' || p.type === filter), [projects, filter]);
  const saveProjects = async next => {
    const oldIds = projects.map(p=>String(p.id)); const newIds = next.map(p=>String(p.id));
    if (!supabase) throw new Error('Supabase is not configured.');
    const changed = next.filter(p=>{const old=projects.find(x=>String(x.id)===String(p.id));return !old||JSON.stringify(old)!==JSON.stringify(p)});
    const payload=changed.map(p=>({...p,id:String(p.id),image_url:p.image_url||'',gallery:p.gallery||[],caseStudyAr:p.caseStudyAr||'',caseStudyEn:p.caseStudyEn||'',palette:p.palette||'',fonts:p.fonts||'',designElements:p.designElements||''}));
    const {error:upsertError} = payload.length ? await supabase.from('projects').upsert(payload) : {error:null};
    if (upsertError) throw upsertError;
    const removed = oldIds.filter(id=>!newIds.includes(id));
    if (removed.length) { const {error} = await supabase.from('projects').delete().in('id',removed); if(error) throw error; }
    setProjects(next);
  };
  const saveSiteSettings = async next => {
    if (!supabase) throw new Error('Supabase is not configured.');
    const {error} = await supabase.from('site_settings').upsert({id:'main',value:next});
    if (error) throw error; setSiteSettings(next);
  };
  const scrollTo = id => { setPage('site'); setMobileOpen(false); setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}),50); };
  if (page === 'dashboard') {
    if (!authReady) return <div className="auth-screen"><div className="auth-card">Loading secure workspace…</div></div>;
    if (!supabase) return <SetupRequired onExit={()=>setPage('site')}/>;
    if (!session) return <AdminLogin onExit={()=>setPage('site')} />;
    return <Dashboard lang={lang} setLang={setLang} projects={projects} saveProjects={saveProjects} siteSettings={siteSettings} saveSiteSettings={saveSiteSettings} onExit={()=>setPage('site')} onSignOut={async()=>{await supabase.auth.signOut();setPage('site')}}/>;
  }
  return <div className={`app ${rtl?'rtl':'ltr'}`} dir={rtl?'rtl':'ltr'}>
    <header className="topbar">
      <a className="wordmark" href="#top" onClick={e=>{e.preventDefault();scrollTo('top')}}><span className="mark">H.</span><span>HADEER <b>IBRAHIM</b><small>GRAPHIC DESIGNER</small></span></a>
      <nav className={mobileOpen?'nav open':'nav'}>{t.nav.map((n,i)=><button key={n} onClick={()=>scrollTo(['about','numbers','services','work','contact'][i])}>{n}</button>)}</nav>
      <div className="top-actions"><button className="lang-btn" onClick={()=>setLang(rtl?'en':'ar')}><Globe2 size={15}/>{t.language}</button><button className="admin-link" onClick={()=>setPage('dashboard')}><LayoutDashboard size={15}/>{t.admin}</button><button className="menu-btn" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button></div>
    </header>
    <main>
      <section className="hx" id="top" dir="ltr">
        <h1 className="hx-sr">Hadeer Ibrahem</h1>
        <div className="hx-stage">
          <svg className="hx-word left" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true"><text x="0" y="294" textLength="600" lengthAdjust="spacingAndGlyphs">HADEER</text></svg>
          <svg className="hx-word right" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true"><text x="0" y="294" textLength="600" lengthAdjust="spacingAndGlyphs">IBRAHEM</text></svg>
          <span className="hx-tag t1">Graphic Designer</span><span className="hx-tag t2">#books #branding</span><span className="hx-tag t3">#posters</span><span className="hx-tag t4">#education</span>
          <div className="hx-ring" aria-hidden="true"><span className="hx-card c1">Ai</span><span className="hx-card c2">Ps</span><span className="hx-card c3">Ai</span><span className="hx-card c4">Id</span><span className="hx-card c5">Ps</span><span className="hx-card c6">Id</span><span className="hx-card c7">Ps</span><span className="hx-card c8">Ai</span><span className="hx-card c9">Id</span><span className="hx-card c10">Ai</span></div>
          <div className="hx-logo"
            onPointerMove={e=>{if(e.pointerType==='mouse'){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.firstChild.style.transform=`rotateY(${(e.clientX-r.left-r.width/2)/r.width*24}deg) rotateX(${-(e.clientY-r.top-r.height/2)/r.height*20}deg)`;}}}
            onPointerLeave={e=>{e.currentTarget.firstChild.style.transform='';}}>
            <img src={brandSymbol} alt="Do Design Da"/>
          </div>
        </div>
        <div className="hx-foot" dir={rtl?'rtl':'ltr'}>
          <p>{content.headline.replace('\n',' ')}</p>
          <div><button className="primary-btn" onClick={()=>scrollTo('work')}>{t.view}<ArrowUpLeft size={18}/></button><button className="text-btn" onClick={()=>scrollTo('about')}>{rtl?'اعرفي أكتر':'About Hadeer'} <ArrowDown size={16}/></button></div>
        </div>
      </section>
      <div className="ticker"><div>{Array.from({length:4},(_,i)=><span key={i}>BOOK DESIGN <b>✳</b> EDUCATIONAL LAYOUT <b>✳</b> TEACHER VISUALS <b>✳</b> CLEAR COMMUNICATION <b>✳</b> </span>)}</div></div>
      <section className="about-section" id="about"><div className="about-label reveal"><span>02 — ABOUT HADEER</span><Sparkles size={18}/></div><div className="about-content reveal"><div className="section-kicker">{rtl?'هدير إبراهيم · القاهرة':'HADEER IBRAHIM · CAIRO'}</div><h2>{content.about}</h2><p>{content.aboutText}</p><div className="about-signature">HADEER <b>IBRAHIM</b> <span>· GRAPHIC DESIGNER</span></div></div><div className="about-shape"><div className="about-orbit"/><div className="about-monogram">H<span>.</span></div><span className="about-tag">DESIGN WITH PURPOSE</span></div></section>
      <section className="stats-section creative-stats" id="numbers">
        <div className="stats-intro"><span>03 — THE NUMBERS</span><h2>{rtl?'الأرقام بتحكي الحكاية':'The work, in numbers'}<i>.</i></h2><p>{rtl?'كل صفحة وراها فكرة، وكل مشروع وراه حكاية.':'Every page has an idea. Every project has a story.'}</p></div>
        <div className="stats-cards">
          <div className="creative-stat-card stat-main"><span className="stat-index">01 / PAGES</span><BookOpen/><strong>{siteSettings.statPages||'6,324'}</strong><small>{rtl?'صفحة اشتغلنا عليها':'Pages designed & formatted'}</small><b className="stat-shape shape-one"/></div>
          <div className="creative-stat-card stat-blue"><span className="stat-index">02 / CLIENTS</span><Users/><strong>{siteSettings.statClients||'26'}</strong><small>{rtl?'مدرس وعميل':'Teachers & clients'}</small><b className="stat-shape shape-two"/></div>
          <div className="creative-stat-card stat-orange"><span className="stat-index">03 / SUBJECTS</span><Layers3/><strong>{siteSettings.statSubjects||'11'}</strong><small>{rtl?'مادة دراسية':'Subjects'}</small><b className="stat-shape shape-three"/></div>
          <div className="creative-stat-card stat-light"><span className="stat-index">04 / PROJECTS</span><Sparkles/><strong>{siteSettings.statProjects||'275'}</strong><small>{rtl?'ملف ومشروع':'Files & projects'}</small><b className="stat-shape shape-four"/></div>
        </div>
        <div className="subject-chart-card">
          <div className="chart-heading"><span>{rtl?'PAGE COUNT / BY SUBJECT':'PAGE COUNT / BY SUBJECT'}</span><h3>{rtl?'كل مادة وليها حكايتها':'Every subject has its own story'}</h3><p>{rtl?'توزيع الصفحات حسب المواد الدراسية':'How the designed pages are distributed across subjects'}</p></div>
          {(siteSettings.subjectPages||[]).length ? <div className="subject-bars">{[...(siteSettings.subjectPages||[])].sort((x,y)=>(Number(y.pages)||0)-(Number(x.pages)||0)).map((item,index)=>{const max=Math.max(...siteSettings.subjectPages.map(x=>Number(x.pages)||0),1);return <div className="subject-bar-row" key={`${item.subject}-${index}`}><div className="subject-bar-label"><span>{item.subject}</span><b>{Number(item.pages||0).toLocaleString('en-US')}</b></div><div className="subject-bar-track"><i style={{width:`${Math.max(0,Math.min(100,(Number(item.pages)||0)/max*100))}%`}}/></div></div>})}</div> : <div className="chart-empty">{rtl?'قريبًا هنضيف توزيع الصفحات لكل مادة من لوحة التحكم.':'Add page counts for each subject from the dashboard.'}</div>}
        </div>
      </section>
      <section className="services-section section" id="services"><div className="section-heading reveal"><div><div className="section-kicker">04 — SERVICES</div><h2>{t.services}<span>.</span></h2><p>{t.servicesSub}</p></div></div>
        <div className="services-grid">
          <Service icon={<BookOpen/>} num="01" title={content.service1} desc={content.service1d}/>
          <Service icon={<Layers3/>} num="02" title={content.service2} desc={content.service2d}/>
          <Service icon={<Sparkles/>} num="03" title={content.service3} desc={content.service3d}/>
          <Service icon={<ImagePlus/>} num="04" title={content.service4} desc={content.service4d}/>
        </div>
      </section>
      <section className="section work-section" id="work">
        <div className="section-heading reveal"><div><div className="section-kicker">05 — PORTFOLIO</div><h2>{t.work}<span>.</span></h2><p>{t.workSub}</p></div><span className="side-index">2023 — 2026</span></div>
        <div className="filters">{[{id:'all',label:t.all},{id:'book',label:t.books},{id:'editorial',label:rtl?'تنسيق داخلي':'Editorial'},{id:'identity',label:t.identity},{id:'poster',label:t.social}].map(f=><button key={f.id} className={filter===f.id?'active':''} onClick={()=>setFilter(f.id)}>{f.label}</button>)}</div>
        {Object.entries(shown.reduce((groups,p)=>{const key=p.subject||p.arCategory||'مشاريع أخرى';(groups[key] ||= []).push(p);return groups;},{})).map(([subject,items])=><div className="portfolio-subject" key={subject}><div className="portfolio-subject-title"><span>SUBJECT COLLECTION</span><h3>{subject}</h3><small>{items.length} {rtl?'مشاريع':'projects'}</small></div><div className="project-grid">{items.map((p,i)=><article className="project-card" key={p.id} onClick={()=>setEditing(p)}>
          <div className="project-visual" style={{'--project-color':p.color}}>{(p.image_url||(p.gallery||[])[0]) ? <img className="project-photo" src={p.image_url||(p.gallery||[])[0]} alt={rtl?p.arTitle:p.title}/> : <ProjectArtwork project={p}/>}<span className="project-number">0{i+1}</span><span className="project-open"><ArrowUpLeft size={20}/></span></div>
          <div className="project-meta"><div><span>{rtl?p.arCategory:p.category}</span><h3>{rtl?p.arTitle:p.title}</h3></div><span className="project-year">{p.year}</span></div>
        </article>)}</div></div>)}
        <div className="work-note">* {rtl?'كل مشروع له معرض صور وتفاصيل مستقلة؛ افتحي المشروع لمشاهدة دراسة التصميم.':'Each project includes its own image gallery and design case study.'}</div>
      </section>
      <section className="process-section section" id="process"><div className="section-heading reveal"><div><div className="section-kicker">06 — THE PROCESS</div><h2>{t.process}<span>.</span></h2><p>{t.processSub}</p></div></div><div className="process-grid">
        {(siteSettings.processSteps?.length?siteSettings.processSteps:defaultContent.processSteps).map((step,i)=><article className="process-step reveal" key={i}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{rtl?step.titleAr:step.titleEn}</h3><p>{rtl?step.textAr:step.textEn}</p></div></article>)}
      </div></section>
      <section className="print-section section" id="print"><div className="print-copy reveal"><div className="section-kicker">07 — FROM SCREEN TO PAPER</div><h2>{rtl?(siteSettings.printTitleAr||t.printTitle):(siteSettings.printTitleEn||t.printTitle)}<span>.</span></h2><p>{rtl?(siteSettings.printTextAr||t.printSub):(siteSettings.printTextEn||t.printSub)}</p><div className="print-caption">DESIGNED WITH DETAIL. MADE TO BE HELD.</div></div><div className="print-media reveal">{siteSettings.printVideoUrl ? <video controls playsInline preload="metadata" src={siteSettings.printVideoUrl}/> : <div className="print-placeholder"><div className="print-book"><span>HADEER IBRAHIM</span><strong>{rtl?'من التصميم':'FROM DESIGN'}<br/>{rtl?'للطباعة':'TO PRINT'}</strong><small>BOOK DESIGN · PRINT FINISH</small></div><span className="media-note">{rtl?'مكان فيديو التصميم والطباعة':'Your design-to-print video will appear here'}</span></div>}</div></section>
      <section className="partners-section section" id="partners"><div className="section-heading reveal"><div><div className="section-kicker">08 — OUR PARTNERS</div><h2>{t.clients}<span>.</span></h2><p>{t.clientsSub}</p></div></div><div className="partner-grid">
        {(siteSettings.partners?.length?siteSettings.partners:defaultContent.partners).map((person,i)=><article className="partner-card reveal" key={i}><div className="partner-photo">{person.imageUrl?<img src={person.imageUrl} alt={person.nameAr||person.nameEn}/>:<span>{(person.nameAr||person.nameEn||'HI').replace('مستر ','').split(' ').slice(0,2).map(x=>x[0]).join('')}</span>}<small>PARTNER {String(i+1).padStart(2,'0')}</small></div><div className="partner-info"><span>{rtl?person.subjectAr:person.subjectEn}</span><h3>{rtl?person.nameAr:person.nameEn}</h3><p>{rtl?person.subjectAr:person.subjectEn}</p><div className="partner-stats"><div><strong>{person.projects||'—'}</strong><small>{rtl?'مشروع':'Projects'}</small></div><div><strong>{person.pages||'—'}</strong><small>{rtl?'صفحة':'Pages'}</small></div></div></div></article>)}
      </div></section>
      <section className="reviews-section section" id="reviews"><div className="section-heading reveal"><div><div className="section-kicker">09 — CLIENT REVIEWS</div><h2>{t.reviews}<span>.</span></h2><p>{t.reviewsSub}</p></div></div>{siteSettings.reviews?.length ? <div className="review-grid">{siteSettings.reviews.map((review,i)=><article className="review-card reveal" key={i}>{review.imageUrl&&<img src={review.imageUrl} alt={review.name||'Client'}/>}<MessageCircle size={22}/><p>{review.text}</p><strong>{review.name}</strong><small>{review.subject}</small>{review.videoUrl&&<a href={review.videoUrl} target="_blank" rel="noreferrer">{rtl?'مشاهدة الفيديو':'Watch video'}</a>}</article>)}</div> : <div className="reviews-empty reveal"><MessageCircle size={28}/><h3>{rtl?'آراء العملاء هتظهر هنا':'Client testimonials will appear here'}</h3><p>{rtl?'ضيفي التقييمات من لوحة التحكم وهتظهر هنا.':'Add testimonials from the dashboard and they will appear here.'}</p></div>}</section>
      <section className="contact-section" id="contact"><div className="contact-top"><span>10 — LET’S CONNECT</span><ArrowUpRight size={24}/></div><h2>{content.contact}</h2><p>{content.contactText}</p><div className="contact-links">{siteSettings.whatsapp&&<a href={siteSettings.whatsapp.startsWith('http')?siteSettings.whatsapp:`https://wa.me/${siteSettings.whatsapp.replace(/[^0-9]/g,'')}`} target="_blank" rel="noreferrer">WhatsApp</a>}{siteSettings.instagram&&<a href={siteSettings.instagram} target="_blank" rel="noreferrer">Instagram</a>}{siteSettings.facebook&&<a href={siteSettings.facebook} target="_blank" rel="noreferrer">Facebook</a>}{siteSettings.email&&<a href={`mailto:${siteSettings.email}`}>Email</a>}{!siteSettings.whatsapp&&!siteSettings.instagram&&!siteSettings.facebook&&!siteSettings.email&&<span className="contact-placeholder">{rtl?'روابط التواصل هتظهر هنا بعد إضافتها من لوحة التحكم.':'Contact links will appear here once added in the dashboard.'}</span>}</div><button className="contact-cta" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>{t.cta}<ArrowUpRight size={22}/></button><div className="contact-orb"/></section>
    </main>
    <footer><a className="wordmark" href="#top"><span className="mark">H.</span><span>HADEER <b>IBRAHIM</b><small>GRAPHIC DESIGNER</small></span></a><span>{t.footer} © 2026</span><div className="socials"><a href="#work" aria-label="Portfolio"><BookOpen size={17}/></a><a href="#contact" aria-label="Contact"><Mail size={17}/></a></div></footer>
    {editing && <ProjectModal project={editing} lang={lang} onClose={()=>setEditing(null)}/>}
  </div>;
}


function SetupRequired({onExit}) { return <div className="auth-screen"><div className="auth-card"><div className="mark">H.</div><h1>إعداد لوحة التحكم</h1><p>قبل تفعيل الدخول والحفظ الأونلاين، اربطي المشروع بحساب Supabase الخاص بيكي عن طريق إضافة مفاتيح المشروع في ملف <b>.env</b>، ثم نفّذي ملف إعداد قاعدة البيانات المرفق.</p><button className="primary-btn" onClick={onExit}>العودة للموقع</button></div></div>; }
function AdminLogin({onExit}) { const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState(''); const [busy,setBusy]=useState(false); const login=async e=>{e.preventDefault();setBusy(true);setError('');const {error}=await supabase.auth.signInWithPassword({email,password});if(error)setError('بيانات الدخول غير صحيحة أو الحساب غير مفعّل. '+error.message);setBusy(false);}; return <div className="auth-screen"><form className="auth-card" onSubmit={login}><div className="mark">H.</div><span className="section-kicker">PRIVATE ADMIN ACCESS</span><h1>لوحة تحكم هدير</h1><p>سجّلي الدخول بالبريد الإلكتروني وكلمة المرور الخاصة بيكي.</p><label>البريد الإلكتروني<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="username"/></label><label>كلمة المرور<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></label>{error&&<div className="auth-error">{error}</div>}<button className="primary-btn" disabled={busy}>{busy?'جاري تسجيل الدخول...':'تسجيل الدخول'}</button><button type="button" className="ghost-btn" onClick={onExit}>العودة للموقع</button></form></div>; }

function ProjectArtwork({project:p}) {
  const ar = p.arTitle || '';
  return <div className={`artwork artwork-${p.type}`}><div className="artwork-glow"/><div className="artwork-paper"><span className="paper-label">{p.type==='book'?'BOOK DESIGN':p.type==='identity'?'TEACHER IDENTITY':p.type==='poster'?'EDUCATIONAL POSTER':'EDITORIAL LAYOUT'}</span><div className="paper-orbit"/><strong>{ar.length>23?ar.slice(0,22)+'…':ar}</strong><small>HADEER IBRAHIM · DESIGN</small></div><div className="artwork-side"/></div>;
}
function Service({icon,num,title,desc}) { return <article className="service-card reveal"><div className="service-top"><span>{num}</span>{icon}</div><h3>{title}</h3><p>{desc}</p><ArrowUpLeft className="service-arrow" size={20}/></article>; }
function ProjectModal({project:p,lang,onClose}) {
 const ar=lang==='ar';
 const images=[...new Set([p.image_url,...(p.gallery||[])].filter(Boolean))];
 const wide=()=>window.matchMedia('(min-width: 901px)').matches;
 const [index,setIndex]=useState(0),[zoom,setZoom]=useState(false),[isWide,setWide]=useState(wide),[spread,setSpread]=useState(p.type==='book');
 const touch=React.useRef(null), strip=React.useRef(null);
 const rtl=p.type==='book'||ar;
 const two=spread&&isWide;
 const start=two&&index>0?index-((index-1)%2):index;
 const shown=two&&start>0?images.slice(start,start+2):images.slice(start,start+1);
 const last=start+shown.length>=images.length;
 const go=i=>{setIndex(Math.max(0,Math.min(images.length-1,i)));setZoom(false)};
 const next=()=>{if(!last)go(start+shown.length)}, prev=()=>go(two?start-2:start-1);
 useEffect(()=>{const key=e=>{if(e.key==='Escape')onClose();if(e.key===(rtl?'ArrowLeft':'ArrowRight'))next();if(e.key===(rtl?'ArrowRight':'ArrowLeft'))prev()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)});
 useEffect(()=>{const before=document.body.style.overflow;document.body.style.overflow='hidden';const resize=()=>setWide(wide());window.addEventListener('resize',resize);return()=>{document.body.style.overflow=before;window.removeEventListener('resize',resize)}},[]);
 useEffect(()=>{strip.current?.children[start]?.scrollIntoView({block:'nearest',inline:'nearest'})},[start]);
 const info=[[ar?'عن المشروع':'About',ar?p.arDescription:p.description],[ar?'دراسة الحالة':'Case study',ar?p.caseStudyAr:p.caseStudyEn],[ar?'الألوان':'Palette',p.palette],[ar?'الخطوط':'Fonts',p.fonts],[ar?'عناصر التصميم':'Design elements',p.designElements]].filter(x=>x[1]);
 const order=()=>{onClose();setTimeout(()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}),80)};
 return <div className="pv" role="dialog" aria-modal="true" aria-label={ar?p.arTitle:p.title} dir={ar?'rtl':'ltr'}>
  <header className="pv-head"><div><span>{ar?p.arCategory:p.category} · {p.year}</span><h2>{ar?p.arTitle:p.title}</h2></div>
   <div className="pv-tools">{images.length>1&&isWide&&<button onClick={()=>{setSpread(!spread);setZoom(false)}}>{spread?(ar?'صفحة':'Single'):(ar?'صفحتين':'Spread')}</button>}{images.length>0&&<button aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?(ar?'تصغير':'Fit'):(ar?'تكبير':'Zoom')}</button>}<button onClick={onClose} aria-label={ar?'إغلاق':'Close'}><X size={20}/></button></div></header>
  <div className="pv-body">
   <aside className="pv-info">{info.map(([title,text])=><section key={title}><h3>{title}</h3><p>{text}</p></section>)}<button className="pv-order" onClick={order}>{ar?'اطلب تصميم مشابه':'Request a similar design'}</button></aside>
   <div className="pv-main">
    <div className="pv-stage" dir={rtl?'rtl':'ltr'}>
     {images.length>1&&<button className="pv-arrow" onClick={prev} disabled={start===0} aria-label={ar?'السابق':'Previous'}>{rtl?'›':'‹'}</button>}
     <div className={`pv-pages${zoom?' zoomed':''}`} onTouchStart={e=>{touch.current=e.touches.length===1?e.touches[0].clientX:null}} onTouchEnd={e=>{if(zoom||touch.current===null)return;const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>50)((d>0)===rtl?next:prev)()}}>
      {images.length?shown.map((url,n)=><img key={url} src={url} alt={`${p.title} ${start+n+1}`} onClick={()=>setZoom(!zoom)}/>):<ProjectArtwork project={p}/>}
     </div>
     {images.length>1&&<button className="pv-arrow" onClick={next} disabled={last} aria-label={ar?'التالي':'Next'}>{rtl?'‹':'›'}</button>}
    </div>
    {images.length>1&&<div className="pv-strip" dir={rtl?'rtl':'ltr'} ref={strip}>{images.map((url,i)=><button key={url} className={i>=start&&i<start+shown.length?'on':''} onClick={()=>go(i)} aria-label={`${ar?'صورة':'Image'} ${i+1}`}><img src={url} alt="" loading="lazy"/></button>)}</div>}
   </div>
  </div>
 </div>
}
function Dashboard({lang,setLang,projects,saveProjects,siteSettings,saveSiteSettings,onExit,onSignOut}) {
 const ar=lang==='ar'; const [tab,setTab]=useState('projects'); const [form,setForm]=useState(null); const [notice,setNotice]=useState(''); const [settingsForm,setSettingsForm]=useState({...defaultContent,...siteSettings}); const [busy,setBusy]=useState(false);
 useEffect(()=>setSettingsForm({...defaultContent,...siteSettings}),[siteSettings]);
 const blank={title:'',arTitle:'',category:'Educational Books',arCategory:'كتب وملازم تعليمية',subject:'الكيمياء',year:'2026',color:'#ff7417',type:'book',description:'',arDescription:'',featured:true,image_url:'',gallery:[],caseStudyAr:'',caseStudyEn:'',palette:'',fonts:'',designElements:''};
 const startNew=()=>setForm({...blank}); const startEdit=p=>setForm({...p}); const update=(k,v)=>setForm(f=>({...f,[k]:v}));
 const change=(k,v)=>setSettingsForm(s=>({...s,[k]:v}));
 const save=async()=>{if(!form.title.trim()||!form.arTitle.trim()){setNotice(ar?'اكتبي اسم المشروع بالعربي والإنجليزي.':'Add the project title in Arabic and English.');return;}setBusy(true);try{const next=form.id?projects.map(p=>p.id===form.id?form:p):[...projects,{...form,id:String(Date.now())}];await saveProjects(next);setForm(null);setNotice(ar?'تم حفظ المشروع أونلاين.':'Project saved online.');}catch(e){setNotice((ar?'تعذر الحفظ: ':'Save failed: ')+e.message);}finally{setBusy(false);}};
 const uploadFile=async(file,folder)=>{if(!file)return '';setBusy(true);try{const ext=file.name.split('.').pop();const path=`${folder}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,'_')}`;const {error}=await supabase.storage.from('portfolio-media').upload(path,file,{upsert:true});if(error)throw error;return supabase.storage.from('portfolio-media').getPublicUrl(path).data.publicUrl;}catch(e){setNotice((ar?'فشل رفع الملف: ':'Upload failed: ')+e.message);return '';}finally{setBusy(false);}};
 const uploadProjectImage=async file=>{const url=await uploadFile(file,'projects');if(url)update('image_url',url);};
 const saveSettings=async()=>{setBusy(true);try{await saveSiteSettings(settingsForm);setNotice(ar?'تم حفظ المحتوى أونلاين.':'Content saved online.');}catch(e){setNotice(e.message);}finally{setBusy(false);}};
 const remove=async id=>{if(confirm(ar?'متأكدة من حذف المشروع؟':'Delete this project?')){try{await saveProjects(projects.filter(p=>p.id!==id));setNotice(ar?'تم حذف المشروع.':'Project deleted.');}catch(e){setNotice(e.message);}}};
 const updateItem=(key,index,field,value)=>change(key,settingsForm[key].map((item,i)=>i===index?{...item,[field]:value}:item));
 const addItem=(key,item)=>change(key,[...(settingsForm[key]||[]),item]);
 const deleteItem=(key,index)=>change(key,settingsForm[key].filter((_,i)=>i!==index));
 const moveItem=(key,index,delta)=>{const arr=[...settingsForm[key]];const to=index+delta;if(to<0||to>=arr.length)return;[arr[index],arr[to]]=[arr[to],arr[index]];change(key,arr);};
 const field=(label,key,multiline=false)=> <label>{label}{multiline?<textarea rows="3" value={settingsForm[key]||''} onChange={e=>change(key,e.target.value)}/>:<input value={settingsForm[key]||''} onChange={e=>change(key,e.target.value)}/>}</label>;
 const nav=[['projects',FolderOpen,'المشاريع'],['home',LayoutDashboard,'المقدمة الرئيسية'],['about',Sparkles,'عن هدير'],['numbers',Layers3,'أرقامنا'],['services',BookOpen,'خدماتنا'],['process',Settings,'طريقة العمل'],['print',Eye,'فيديو التصميم والطباعة'],['partners',Globe2,'شركاء النجاح'],['reviews',MessageCircle,'آراء العملاء'],['contact',Mail,'التواصل']];
 const title=nav.find(x=>x[0]===tab)?.[2]||'لوحة التحكم';
 return <div className="dashboard" dir={ar?'rtl':'ltr'}><aside className="dash-sidebar"><a className="wordmark dash-logo" onClick={onExit}><span className="mark">H.</span><span>HADEER <b>IBRAHIM</b></span></a><div className="dash-profile"><div className="avatar">HI</div><div><strong>Hadeer Ibrahim</strong><small>{ar?'مساحة الإدارة الشخصية':'Personal workspace'}</small></div></div><div className="dash-nav-label">{ar?'إدارة الموقع':'WEBSITE CONTENT'}</div>{nav.map(([id,Icon,label])=><button key={id} className={tab===id?'selected':''} onClick={()=>{setTab(id);setForm(null)}}><Icon size={17}/>{ar?label:id==='projects'?'Projects':label}<span>{id==='projects'?projects.length:''}</span></button>)}<div className="sidebar-bottom"><button onClick={onExit}><Eye size={17}/>{ar?'معاينة الموقع':'View website'}</button><button onClick={()=>setLang(ar?'en':'ar')}><Globe2 size={17}/>{ar?'English':'العربية'}</button><button onClick={onSignOut}><X size={17}/>{ar?'تسجيل الخروج':'Sign out'}</button></div></aside>
 <main className="dash-main"><header className="dash-header"><div><span className="dash-breadcrumb">{ar?'لوحة التحكم':'DASHBOARD'} / {ar?title:tab.toUpperCase()}</span><h1>{form?(ar?'تعديل المشروع':'Edit project'):ar?title:tab==='projects'?'Portfolio projects':title}</h1></div><button className="view-site" onClick={onExit}><Eye size={16}/>{ar?'عرض الموقع':'View site'}</button></header>
 {tab==='projects'&&!form&&<><div className="dash-summary"><div><span>إجمالي المشاريع</span><strong>{String(projects.length).padStart(2,'0')}</strong></div><div><span>مشاريع مميزة</span><strong>{String(projects.filter(p=>p.featured).length).padStart(2,'0')}</strong></div><div><span>حالة المحتوى</span><strong className="status-live">قيد التجهيز</strong></div></div><div className="dash-list-head"><div><h2>كل المشاريع</h2><p>أضيفي وعدّلي المشاريع اللي بتظهر في معرض الأعمال.</p></div><button className="primary-btn" onClick={startNew}><Plus size={17}/>إضافة مشروع</button></div><div className="subject-groups">{Object.entries(projects.reduce((groups,p)=>{const key=p.subject||p.arCategory||'مشاريع أخرى';(groups[key] ||= []).push(p);return groups;},{})).map(([subject,items])=><section className="subject-group" key={subject}><div className="subject-group-heading"><div><span>SUBJECT / المادة</span><h3>{subject}</h3></div><b>{String(items.length).padStart(2,'0')} مشاريع</b></div><div className="project-table">{items.map(p=><div className="dash-project-row" key={p.id}><div className="dash-thumb" style={{background:p.color}}><span>{p.type==='book'?'BK':p.type==='identity'?'ID':p.type==='poster'?'PS':'ED'}</span></div><div className="dash-project-info"><strong>{ar?p.arTitle:p.title}</strong><small>{ar?p.arCategory:p.category} · {p.year} · {(p.gallery||[]).length+(p.image_url?1:0)} صور</small></div><span className="featured-tag">{p.featured?'مميز':'عادي'}</span><div className="row-actions"><button onClick={()=>startEdit(p)} aria-label="Edit"><Pencil size={17}/></button><button onClick={()=>remove(p.id)} aria-label="Delete"><Trash2 size={17}/></button></div></div>)}</div></section>)}</div></>}
 {tab==='projects'&&form&&<div className="editor-panel"><div className="editor-head"><div><h2>{form.id?'بيانات المشروع':'مشروع جديد'}</h2><p>املئي البيانات الأساسية، وبعدها احفظي التغييرات.</p></div><button className="ghost-btn" onClick={()=>setForm(null)}>إلغاء</button></div><div className="editor-grid"><label>اسم المشروع — عربي<input value={form.arTitle} onChange={e=>update('arTitle',e.target.value)}/></label><label>اسم المشروع — إنجليزي<input value={form.title} onChange={e=>update('title',e.target.value)}/></label><label>المادة / القسم<input value={form.subject||''} onChange={e=>update('subject',e.target.value)} placeholder="مثال: الكيمياء، اللغة الإنجليزية، التاريخ"/></label><label>التصنيف — عربي<input value={form.arCategory} onChange={e=>update('arCategory',e.target.value)}/></label><label>التصنيف — إنجليزي<input value={form.category} onChange={e=>update('category',e.target.value)}/></label><label>سنة المشروع<input value={form.year} onChange={e=>update('year',e.target.value)}/></label><label>نوع المشروع<select value={form.type} onChange={e=>update('type',e.target.value)}><option value="book">كتب وملازم</option><option value="editorial">تنسيق داخلي</option><option value="identity">هوية بصرية</option><option value="poster">بوسترات وسوشيال</option></select></label><label>وصف مختصر — عربي<textarea rows="3" value={form.arDescription} onChange={e=>update('arDescription',e.target.value)}/></label><label>وصف مختصر — إنجليزي<textarea rows="3" value={form.description} onChange={e=>update('description',e.target.value)}/></label><label className="full-field">صور المشروع (يمكن اختيار أكثر من صورة)<input type="file" accept="image/*" multiple onChange={async e=>{const files=[...e.target.files];const urls=[];for(const file of files){const url=await uploadFile(file,'projects');if(url)urls.push(url);}if(urls.length)update('gallery',[...(form.gallery||[]),...urls]);e.target.value='';}}/>{(form.gallery||[]).map((url,i)=><div className="gallery-edit-item" key={url}><img className="editor-preview" src={url} alt={`Project ${i+1}`}/><button type="button" className="ghost-btn" onClick={()=>update('image_url',url)}>تعيين كغلاف</button><button type="button" className="ghost-btn" disabled={i===0} onClick={()=>{const a=[...form.gallery];[a[i-1],a[i]]=[a[i],a[i-1]];update('gallery',a)}}>↑</button><button type="button" className="ghost-btn" disabled={i===form.gallery.length-1} onClick={()=>{const a=[...form.gallery];[a[i+1],a[i]]=[a[i],a[i+1]];update('gallery',a)}}>↓</button><button type="button" className="ghost-btn danger" onClick={()=>update('gallery',form.gallery.filter((_,n)=>n!==i))}>حذف الصورة</button></div>)}<small>الصورة الرئيسية الحالية: {form.image_url?'موجودة':'لم تُحدد بعد'}</small><input type="file" accept="image/*" onChange={e=>uploadProjectImage(e.target.files?.[0])}/>{form.image_url&&<img className="editor-preview" src={form.image_url} alt="Project cover"/>}<input value={form.image_url||''} onChange={e=>update('image_url',e.target.value)} placeholder="رابط صورة الغلاف"/></label><label className="full-field">دراسة المشروع — عربي<textarea rows="4" value={form.caseStudyAr||''} onChange={e=>update('caseStudyAr',e.target.value)} placeholder="الفكرة، الهدف، طريقة تنظيم الصفحات..."/></label><label className="full-field">Case study — English<textarea rows="4" value={form.caseStudyEn||''} onChange={e=>update('caseStudyEn',e.target.value)}/></label><label>الألوان المستخدمة (أكواد أو أسماء)<textarea rows="2" value={form.palette||''} onChange={e=>update('palette',e.target.value)} placeholder="#293581, #7aa2be..."/></label><label>الخطوط المستخدمة<textarea rows="2" value={form.fonts||''} onChange={e=>update('fonts',e.target.value)} placeholder="اسم الخط واستخدامه"/></label><label className="full-field">الفريمات والعناصر البصرية<textarea rows="3" value={form.designElements||''} onChange={e=>update('designElements',e.target.value)}/></label><label className="color-field">لون خلفية العرض<div><input type="color" value={form.color} onChange={e=>update('color',e.target.value)}/><span>{form.color}</span></div></label><label className="check-field"><input type="checkbox" checked={form.featured} onChange={e=>update('featured',e.target.checked)}/>إظهار المشروع ضمن الأعمال المميزة</label></div><div className="editor-actions"><button className="primary-btn" onClick={save} disabled={busy}><Check size={17}/>حفظ المشروع</button><button className="ghost-btn" onClick={()=>setForm(null)}>رجوع</button></div></div>}
 {tab==='home'&&<div className="editor-panel"><div className="editor-head"><div><h2>المقدمة الرئيسية</h2><p>عدّلي العنوان والوصف الظاهرين في أول الموقع.</p></div></div><div className="editor-grid">{field('العنوان الرئيسي — عربي','heroTitleAr',true)}{field('Hero headline — English','heroTitleEn',true)}{field('الوصف — عربي','introAr',true)}{field('Hero intro — English','introEn',true)}</div></div>}
 {tab==='about'&&<div className="editor-panel"><div className="editor-head"><div><h2>عن هدير</h2><p>عدّلي عنوان ونبذة التعريف.</p></div></div><div className="editor-grid">{field('العنوان — عربي','aboutTitleAr')}{field('About title — English','aboutTitleEn')}{field('النبذة — عربي','aboutTextAr',true)}{field('About text — English','aboutTextEn',true)}</div></div>}
 {tab==='numbers'&&<div className="editor-panel"><div className="editor-head"><div><h2>أرقامنا</h2><p>عدّلي الإحصائيات وأضيفي عدد الصفحات في كل مادة لعرض الرسم البياني.</p></div></div><div className="editor-grid">{field('عدد الصفحات','statPages')}{field('عدد المدرسين والعملاء','statClients')}{field('عدد المواد','statSubjects')}{field('عدد الملفات والمشاريع','statProjects')}</div><div className="subject-pages-editor"><div className="subject-pages-head"><h3>توزيع الصفحات حسب المادة</h3><button type="button" className="subject-add-btn" onClick={()=>change('subjectPages',[...(settingsForm.subjectPages||[]),{subject:'',pages:''}])}><Plus size={15}/> إضافة مادة</button></div>{(settingsForm.subjectPages||[]).map((item,index)=><div className="subject-page-edit-row" key={index}><input aria-label="اسم المادة" placeholder="اسم المادة" value={item.subject||''} onChange={e=>change('subjectPages',settingsForm.subjectPages.map((x,i)=>i===index?{...x,subject:e.target.value}:x))}/><input aria-label="عدد الصفحات" type="number" min="0" placeholder="عدد الصفحات" value={item.pages||''} onChange={e=>change('subjectPages',settingsForm.subjectPages.map((x,i)=>i===index?{...x,pages:e.target.value}:x))}/><button type="button" className="subject-remove-btn" aria-label="حذف المادة" onClick={()=>change('subjectPages',settingsForm.subjectPages.filter((_,i)=>i!==index))}><Trash2 size={15}/></button></div>)}{!(settingsForm.subjectPages||[]).length&&<p className="subject-pages-empty">لسه مفيش بيانات للمواد. أضيفي كل مادة وعدد صفحاتها.</p>}</div></div>}
 {tab==='services'&&<div className="editor-panel"><div className="editor-head"><div><h2>خدماتنا</h2><p>عدّلي أسماء الخدمات ووصفها باللغتين.</p></div></div><div className="editor-grid">{[1,2,3,4].map(n=><React.Fragment key={n}>{field(`الخدمة ${n} — عربي`,`service${n}Ar`)}{field(`Service ${n} — English`,`service${n}En`)}{field(`وصف الخدمة ${n} — عربي`,`service${n}dAr`,true)}{field(`Service ${n} description — English`,`service${n}dEn`,true)}</React.Fragment>)}</div></div>}
 {tab==='process'&&<div className="editor-panel"><div className="editor-head"><div><h2>طريقة العمل</h2><p>أضيفي الخطوات وعدّليها ورتّبي ظهورها على الموقع.</p></div><button className="primary-btn" onClick={()=>addItem('processSteps',{titleAr:'',titleEn:'',textAr:'',textEn:''})}><Plus size={16}/>إضافة خطوة</button></div>{(settingsForm.processSteps||[]).map((item,i)=><div className="repeat-editor" key={i}><div className="repeat-head"><strong>الخطوة {i+1}</strong><div><button className="ghost-btn" onClick={()=>moveItem('processSteps',i,-1)}>↑</button><button className="ghost-btn" onClick={()=>moveItem('processSteps',i,1)}>↓</button><button className="ghost-btn danger" onClick={()=>deleteItem('processSteps',i)}>حذف</button></div></div><div className="editor-grid">{['titleAr','titleEn','textAr','textEn'].map((k,j)=><label>{['العنوان بالعربي','Title in English','الوصف بالعربي','Description in English'][j]}{j>1?<textarea rows="2" value={item[k]||''} onChange={e=>updateItem('processSteps',i,k,e.target.value)}/>:<input value={item[k]||''} onChange={e=>updateItem('processSteps',i,k,e.target.value)}/>}</label>)}</div></div>)}</div>}
 {tab==='print'&&<div className="editor-panel"><div className="editor-head"><div><h2>فيديو من التصميم للطباعة</h2><p>الصقي رابط فيديو عام. يدعم الموقع عرض رابط فيديو مباشر.</p></div></div><div className="editor-grid">{field('رابط الفيديو','printVideoUrl')}{field('عنوان القسم — عربي','printTitleAr')}{field('Title — English','printTitleEn')}{field('وصف القسم — عربي','printTextAr',true)}{field('Description — English','printTextEn',true)}</div><p className="section-footnote">لرفع الفيديو مباشرةً، يلزم تفعيل نوع ملفات الفيديو في إعدادات مساحة التخزين على Supabase؛ حاليًا استخدمي رابط فيديو عام.</p></div>}
 {tab==='partners'&&<div className="editor-panel"><div className="editor-head"><div><h2>شركاء النجاح</h2><p>أضيفي المدرسين المميزين وصورهم وأعداد المشاريع والصفحات.</p></div><button className="primary-btn" onClick={()=>addItem('partners',{nameAr:'',nameEn:'',subjectAr:'',subjectEn:'',projects:'',pages:'',imageUrl:''})}><Plus size={16}/>إضافة مدرس</button></div>{(settingsForm.partners||[]).map((item,i)=><div className="repeat-editor" key={i}><div className="repeat-head"><strong>{item.nameAr||`مدرس ${i+1}`}</strong><button className="ghost-btn danger" onClick={()=>deleteItem('partners',i)}>حذف</button></div><div className="editor-grid">{[['nameAr','اسم المدرس — عربي'],['nameEn','Teacher name — English'],['subjectAr','المادة — عربي'],['subjectEn','Subject — English'],['projects','عدد المشاريع'],['pages','إجمالي الصفحات']].map(([k,l])=><label>{l}<input value={item[k]||''} onChange={e=>updateItem('partners',i,k,e.target.value)}/></label>)}<label>الصورة الشخصية<input type="file" accept="image/*" onChange={async e=>{const url=await uploadFile(e.target.files?.[0],'partners');if(url)updateItem('partners',i,'imageUrl',url)}}/>{item.imageUrl&&<img className="editor-preview" src={item.imageUrl} alt="Teacher"/>}<input value={item.imageUrl||''} onChange={e=>updateItem('partners',i,'imageUrl',e.target.value)} placeholder="رابط الصورة"/></label></div></div>)}</div>}
 {tab==='reviews'&&<div className="editor-panel"><div className="editor-head"><div><h2>آراء العملاء</h2><p>أضيفي تقييمًا مكتوبًا أو رابط فيديو رأي العميل.</p></div><button className="primary-btn" onClick={()=>addItem('reviews',{name:'',subject:'',text:'',imageUrl:'',videoUrl:''})}><Plus size={16}/>إضافة رأي</button></div>{(settingsForm.reviews||[]).map((item,i)=><div className="repeat-editor" key={i}><div className="repeat-head"><strong>{item.name||`رأي ${i+1}`}</strong><button className="ghost-btn danger" onClick={()=>deleteItem('reviews',i)}>حذف</button></div><div className="editor-grid">{[['name','اسم العميل'],['subject','المادة أو التخصص'],['videoUrl','رابط فيديو الرأي']].map(([k,l])=><label>{l}<input value={item[k]||''} onChange={e=>updateItem('reviews',i,k,e.target.value)}/></label>)}<label className="full-field">نص الرأي<textarea rows="4" value={item.text||''} onChange={e=>updateItem('reviews',i,'text',e.target.value)}/></label><label>صورة العميل<input type="file" accept="image/*" onChange={async e=>{const url=await uploadFile(e.target.files?.[0],'reviews');if(url)updateItem('reviews',i,'imageUrl',url)}}/>{item.imageUrl&&<img className="editor-preview" src={item.imageUrl} alt="Client"/>}<input value={item.imageUrl||''} onChange={e=>updateItem('reviews',i,'imageUrl',e.target.value)}/></label></div></div>)}</div>}
 {tab==='contact'&&<div className="editor-panel"><div className="editor-head"><div><h2>التواصل</h2><p>روابط التواصل والعنوان الظاهر في آخر الموقع.</p></div></div><div className="editor-grid">{field('WhatsApp','whatsapp')}{field('Email','email')}{field('Instagram URL','instagram')}{field('Facebook URL','facebook')}{field('عنوان التواصل — عربي','contactTitleAr')}{field('Contact title — English','contactTitleEn')}{field('وصف التواصل — عربي','contactTextAr',true)}{field('Contact text — English','contactTextEn',true)}</div></div>}
 {tab!=='projects'&&<div className="editor-actions"><button className="primary-btn" onClick={saveSettings} disabled={busy}><Check size={17}/>{busy?'جاري الحفظ...':'حفظ التعديلات'}</button></div>}
 {notice&&<div className="dash-notice">{notice}</div>}<div className="dash-footnote">التعديلات تُحفظ في قاعدة البيانات السحابية وتظهر على الموقع بعد الحفظ.</div></main></div>;
}

createRoot(document.getElementById('root')).render(<App/>);
