import { ArrowLeft, ArrowUpLeft, Camera, CheckCircle2, ChevronLeft, FileSignature, Fingerprint, Menu, ScanSearch, ShieldCheck, Smartphone, Store, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { Brand } from '../components/Layout';
import type { Role, View } from '../types';
import heroPhoto from '../assets/hero.webp';
import lifestylePhoto from '../assets/lifestyle.webp';

type Props={onLogin:()=>void;onDemo:(role:Role,view?:View)=>void};
export function Landing({onLogin,onDemo}:Props){
 const [menu,setMenu]=useState(false);
 const close=()=>setMenu(false);
 return <div className="landing" id="home">
  <header className="landing-header"><div className="landing-container landing-nav">
   <a className="landing-brand" href="#home" onClick={close} aria-label="هواتفي — الرئيسية"><Brand/></a>
   <nav className={menu?'landing-links open':'landing-links'} aria-label="القائمة الرئيسية">
    <a href="#home" onClick={close}>الرئيسية</a><a href="#features" onClick={close}>الخدمات</a><a href="#how-it-works" onClick={close}>كيف يعمل؟</a><a href="#accounts" onClick={close}>التجار والأفراد</a>
   </nav>
   <div className="landing-nav-actions"><button className="landing-login" onClick={onLogin}>تسجيل الدخول</button><button className="landing-primary" onClick={()=>onDemo('user')}>جرّب المنصة <ArrowUpLeft size={17}/></button><button className="landing-menu-toggle" aria-label={menu?'إغلاق القائمة':'فتح القائمة'} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
  </div></header>
  <main>
   <section className="landing-hero landing-container">
    <div className="landing-hero-copy">
     <div className="landing-eyebrow"><span><ShieldCheck size={16}/></span> منصتك الرقمية لإدارة أجهزة الموبايل</div>
     <h1>موبايلك له حكاية.<br/><span>خلّيها موثّقة.</span></h1>
     <p>سجّل أجهزتك، احتفظ بتاريخ ملكيتها، وتابع البيع والشراء والصيانة في مكان واحد. تجربة أبسط وأكثر وضوحًا مع هواتفي.</p>
     <div className="landing-hero-actions"><button className="landing-primary large" onClick={onLogin}>ابدأ الآن <ArrowLeft size={20}/></button><a className="landing-secondary" href="#features">استكشف الخدمات <ChevronLeft size={18}/></a></div>
     <div className="landing-checks"><span><CheckCircle2 size={17}/> سجل ملكية</span><span><CheckCircle2 size={17}/> معاملات منظمة</span><span><CheckCircle2 size={17}/> متابعة الأجهزة</span></div>
    </div>
    <div className="landing-image-wrap"><img src={heroPhoto} alt="هواتف ذكية حديثة بألوان بنفسجية وأزرق وذهبي بتصوير استوديو"/><div className="hero-image-card"><span className="round-feature teal"><Fingerprint size={25}/></span><span><b>كل جهاز له سجل</b><small>ملكية · معاملات · صيانة</small></span><span className="image-card-check"><CheckCircle2 size={19}/></span></div><div className="hero-image-chip"><Camera size={17}/> MY PHONES</div></div>
   </section>
   <section className="landing-strip"><div className="landing-container strip-inner"><div><Smartphone size={22}/> إدارة أجهزتك بسهولة</div><div><ShieldCheck size={22}/> متابعة البلاغات</div><div><FileSignature size={22}/> توثيق المعاملات</div><div><Store size={22}/> حلول متكاملة للتجار</div></div></section>
   <section className="landing-container landing-section" id="features">
    <div className="landing-section-heading"><div><p className="section-label">خدمات هواتفي</p><h2>كل اللي تحتاجه،<br/> في منصة واحدة.</h2></div><p>من لحظة تسجيل الهاتف وحتى متابعة صيانته ونقل ملكيته، كل التفاصيل قدامك بشكل واضح ومنظم.</p></div>
    <div className="service-grid">
     <article className="service-card lavender"><span className="service-icon"><Smartphone size={31}/></span><h3>سجّل أجهزتك</h3><p>أنشئ سجلًا لكل جهاز، واستعرض بياناته وملكيته من حسابك.</p><button onClick={()=>onDemo('user','devices')}>اكتشف الخدمة <ArrowLeft size={17}/></button></article>
     <article className="service-card aqua"><span className="service-icon"><ScanSearch size={31}/></span><h3>افحص قبل ما تشتري</h3><p>استعرض حالة سجل الجهاز التجريبي قبل اتخاذ قرار الشراء.</p><button onClick={()=>onDemo('user','check')}>جرّب الفحص <ArrowLeft size={17}/></button></article>
     <article className="service-card peach"><span className="service-icon"><FileSignature size={31}/></span><h3>بيع وشراء بثقة</h3><p>نظّم طلبات نقل الملكية والعقود والفواتير في حساب واحد.</p><button onClick={()=>onDemo('user','contracts')}>استعرض المعاملات <ArrowLeft size={17}/></button></article>
    </div>
   </section>
   <section className="landing-how landing-container" id="how-it-works"><div className="how-image"><img src={lifestylePhoto} alt="يد تمسك هاتفًا ذكيًا في أجواء عمل معاصرة"/></div><div className="how-copy"><p className="section-label">كيف يعمل هواتفي؟</p><h2>من أول تسجيل<br/>لحد آخر معاملة.</h2><p>مسار بسيط وواضح لإدارة أجهزتك دون التعقيد.</p><div className="how-step"><span>1</span><div><b>أنشئ حسابك</b><p>اختر حساب الأفراد أو التجار حسب احتياجك.</p></div></div><div className="how-step"><span>2</span><div><b>أضف جهازك</b><p>سجّل بيانات الجهاز وأرفق المستندات عند تفعيل المنظومة.</p></div></div><div className="how-step"><span>3</span><div><b>تابع كل معاملاته</b><p>تابع السجلات والطلبات من لوحة تحكمك.</p></div></div><button className="landing-primary" onClick={onLogin}>ابدأ التجربة <ArrowLeft size={18}/></button></div></section>
   <section className="landing-container landing-section accounts-section" id="accounts"><div className="landing-section-heading"><div><p className="section-label">اختر ما يناسبك</p><h2>للأفراد وللتجار.</h2></div><p>واجهة مختلفة تناسب طبيعة كل حساب، من إدارة جهازك إلى تشغيل متجرك.</p></div><div className="accounts-grid"><article className="account-feature individual"><span className="account-feature-icon"><UserRound size={29}/></span><div><h3>حساب الأفراد</h3><p>أجهزتك، العقود، سجلات الصيانة والبلاغات في مكان واحد.</p></div><button onClick={()=>onDemo('user')}>استعرض حساب الأفراد <ArrowLeft size={18}/></button></article><article className="account-feature merchant"><span className="account-feature-icon"><Store size={29}/></span><div><h3>حساب التاجر</h3><p>إدارة المخزون والموظفين والصيانة والمبيعات من لوحة واحدة.</p></div><button onClick={()=>onDemo('merchant')}>استعرض حساب التاجر <ArrowLeft size={18}/></button></article></div></section>
  </main>
  <footer className="landing-footer"><div className="landing-container landing-footer-inner"><Brand/><p>© 2026 هواتفي — نسخة عرض تجريبية، دون ربط بخدمات حقيقية.</p><a href="#home">العودة للأعلى ↑</a></div></footer>
 </div>
}
