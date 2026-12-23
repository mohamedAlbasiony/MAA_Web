import { Bell, ChevronDown, ChevronLeft, CircleHelp, LogOut, Menu, Search, ShieldCheck, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { navigation, roleNames } from '../data';
import type { Role, View } from '../types';

export function Brand(){return <div className="brand"><span className="brand-mark" aria-hidden="true"><span className="brand-device"><i/><b>M</b></span><span className="brand-spark"/></span><div><strong>هواتفي<span>.</span></strong><small>MY PHONES</small></div></div>}

type Props = {role:Role; view:View; onNavigate:(view:View)=>void; onRole:(role:Role)=>void; onExit:()=>void; onHome:()=>void; children:ReactNode};
export function Layout({role,view,onNavigate,onRole,onExit,onHome,children}:Props){
  const [mobile,setMobile]=useState(false);
  const [popover,setPopover]=useState<'bell'|'help'|null>(null);
  const [search,setSearch]=useState('');
  const results=navigation[role].filter(x=>x.label.includes(search.trim()));
  return <div className="app-shell">
    {mobile&&<button className="mobile-scrim" aria-label="إغلاق القائمة" onClick={()=>setMobile(false)}/>}
    <aside className={'sidebar '+(mobile?'is-open':'')}>
      <div className="sidebar-top"><button className="brand-button" onClick={()=>{onHome();setMobile(false)}} aria-label="الصفحة الرئيسية"><Brand/></button><button className="icon-button sidebar-close" onClick={()=>setMobile(false)} aria-label="إغلاق القائمة"><X/></button></div>
      <div className="workspace-label">مساحة العمل</div>
      <div className="workspace"><span className="workspace-icon">{role==='user'?'م':role==='merchant'?'ت':role==='officer'?'ب':'إ'}</span><div><strong>{roleNames[role]}</strong><small>بيئة العرض</small></div><ChevronDown size={15}/><select aria-label="تغيير دور العرض التجريبي" value={role} onChange={e=>{onRole(e.target.value as Role);setMobile(false);setSearch('')}}>{Object.entries(roleNames).map(([key,name])=><option key={key} value={key}>{name}</option>)}</select></div>
      <div className="workspace-label nav-label">القائمة الرئيسية</div>
      <nav>{navigation[role].map(({id,label,icon:Icon})=><button key={id} className={'nav-item '+(view===id?'active':'')} aria-current={view===id?'page':undefined} onClick={()=>{onNavigate(id);setMobile(false);setSearch('')}}><Icon size={20} strokeWidth={1.75}/><span>{label}</span>{view===id&&<span className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="demo-note"><ShieldCheck size={20}/><div><strong>وضع العرض التجريبي</strong><small>البيانات والعمليات محاكاة فقط.</small></div></div><button className="nav-item logout" onClick={onExit}><LogOut size={19}/> شاشة الدخول</button></div>
    </aside>
    <div className="main-shell"><header className="topbar">
      <button className="icon-button mobile-menu" onClick={()=>setMobile(true)} aria-label="فتح القائمة"><Menu/></button>
      <div className="breadcrumb"><span>لوحة التحكم</span><ChevronLeft size={15}/><strong>{navigation[role].find(n=>n.id===view)?.label||'هواتفي'}</strong></div>
      <div className="top-actions">
        <div className="global-search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث عن صفحة..." aria-label="بحث عن صفحة"/>{search.trim()&&<div className="search-results">{results.length?results.map(r=><button key={r.id} onClick={()=>{onNavigate(r.id);setSearch('')}}>{r.label}</button>):<small>لا توجد صفحة مطابقة</small>}</div>}</div>
        <div className="head-popover"><button className="icon-button" aria-label="المساعدة" onClick={()=>setPopover(popover==='help'?null:'help')}><CircleHelp size={21}/></button>{popover==='help'&&<div className="popover"><strong>مساعدة</strong><p>استكشف صفحات المنظومة عبر القائمة. لا تدخل بيانات شخصية حقيقية في النسخة التجريبية.</p></div>}</div>
        <div className="head-popover"><button className="icon-button notification-button" aria-label="الإشعارات" onClick={()=>setPopover(popover==='bell'?null:'bell')}><Bell size={21}/><i/></button>{popover==='bell'&&<div className="popover"><strong>الإشعارات</strong><p>تمت إضافة بيانات عرض لتجربة المنصة.</p><button className="text-button" onClick={()=>{onNavigate(role==='user'?'devices':'dashboard');setPopover(null)}}>عرض التفاصيل</button></div>}</div>
        <div className="account-chip"><span className="avatar">م</span><div><strong>حساب تجريبي</strong><small>{roleNames[role]}</small></div></div>
      </div>
    </header><main className="content">{children}</main><footer className="footer"><span>هواتفي © 2026</span><span>نموذج واجهة ويب · لا يتصل بخدمات حقيقية</span></footer></div>
  </div>
}
