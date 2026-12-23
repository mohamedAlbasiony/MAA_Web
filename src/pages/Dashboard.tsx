import { ArrowLeft, ArrowLeftRight, ChevronLeft, ClipboardCheck, FileSignature, Plus, ScanSearch, ShieldAlert, ShieldCheck, Smartphone, Store, Users, Wrench, Boxes, CircleCheck, Clock3, type LucideIcon } from 'lucide-react';
import { DevicesPanel, PageHeader, RecordsPanel } from '../components/UI';
import type { Action, Device, RecordItem, Role, View } from '../types';
import heroPhoto from '../assets/hero.webp';

type Props={role:Role;devices:Device[];records:Partial<Record<View,RecordItem[]>>;navigate:(v:View)=>void;onAction:(a:Action)=>void;onDevice:(d:Device)=>void;onRecord:(r:RecordItem)=>void};
type Stat={label:string;value:number;icon:LucideIcon;color:string;note:string};
export function Dashboard({role,devices,records,navigate,onAction,onDevice,onRecord}:Props){
 const count=(v:View)=>records[v]?.length||0;
 const stats:Stat[]=role==='user'?[
 {label:'الأجهزة المسجلة',value:devices.length,icon:Smartphone,color:'blue',note:'كل أجهزتك في مكان واحد'},
 {label:'الأجهزة الموثقة',value:devices.filter(d=>d.status==='verified').length,icon:ShieldCheck,color:'green',note:'ملكية موثقة في العرض'},
 {label:'العقود والفواتير',value:count('contracts'),icon:FileSignature,color:'purple',note:'سجل معاملاتك'},
 {label:'البلاغات',value:count('reports'),icon:ShieldAlert,color:'orange',note:'متابعة آخر المستجدات'}
 ]:role==='merchant'?[
 {label:'أصناف المخزون',value:count('inventory'),icon:Boxes,color:'blue',note:'المخزون التجريبي'},
 {label:'طلبات الصيانة',value:count('repair'),icon:Wrench,color:'green',note:'متابعة الأجهزة'},
 {label:'العقود',value:count('contracts'),icon:FileSignature,color:'purple',note:'سجل المعاملات'},
 {label:'الموظفون',value:count('employees'),icon:Users,color:'orange',note:'فريق المحل'}
 ]:role==='officer'?[
 {label:'بلاغات تجريبية',value:count('reports'),icon:ClipboardCheck,color:'blue',note:'لا توجد بلاغات رسمية'},
 {label:'أجهزة مستردة',value:count('recovered'),icon:Smartphone,color:'green',note:'سجلات محاكاة'}
 ]:[
 {label:'الحسابات للمراجعة',value:count('accounts'),icon:Users,color:'blue',note:'بيانات العرض'},
 {label:'التجار',value:count('stores'),icon:Store,color:'green',note:'متاجر تجريبية'},
 {label:'البلاغات',value:count('reports'),icon:ClipboardCheck,color:'purple',note:'سجلات تجريبية'}
 ];
 const user=role==='user';
 const quick=user?[
 {name:'فحص جهاز',detail:'تحقق من حالة جهاز مسجل',icon:ScanSearch,color:'blue',run:()=>navigate('check')},
 {name:'نقل الملكية',detail:'إنشاء طلب بيع آمن',icon:ArrowLeftRight,color:'green',run:()=>onAction('transfer')},
 {name:'تقديم بلاغ',detail:'سجل بلاغ فقد أو سرقة',icon:ShieldAlert,color:'orange',run:()=>onAction('report')},
 {name:'البحث عن تاجر',detail:'استعرض التجار المعتمدين',icon:Store,color:'purple',run:()=>navigate('stores')}
 ]:role==='merchant'?[
 {name:'إضافة صنف',detail:'سجل صنفًا في المخزون',icon:Boxes,color:'blue',run:()=>onAction('inventory')},
 {name:'فحص جهاز',detail:'استعلم عن حالة جهاز تجريبي',icon:ScanSearch,color:'green',run:()=>navigate('check')},
 {name:'طلب صيانة',detail:'سجل طلبًا جديدًا',icon:Wrench,color:'orange',run:()=>onAction('repair')},
 {name:'إدارة الموظفين',detail:'استعرض أعضاء الفريق',icon:Users,color:'purple',run:()=>navigate('employees')}
 ]:navigationQuick(role,navigate);
 const mainTitle=user?'أجهزتك، في أمان.':role==='merchant'?'أدر أعمالك بثقة.':role==='officer'?'متابعة البلاغات والأجهزة.':'إدارة المنظومة من مكان واحد.';
 const heading=user?'أهلاً بك 👋':role==='merchant'?'لوحة التاجر':role==='officer'?'لوحة الضابط التجريبية':'لوحة المسؤول';
 return <>
  <PageHeader title={heading} description={user?'إليك نظرة على أجهزتك ومعاملاتك اليوم.':'تابع السجلات والأنشطة من لوحة عملك.'} actions={<><span className="date-tag"><Clock3 size={16}/> 23 ديسمبر 2026</span>{user&&<button className="primary-button" onClick={()=>onAction('device')}><Plus size={20}/> تسجيل جهاز</button>}</>}/>
  <section className="hero"><div className="hero-content"><div className="hero-kicker"><ShieldCheck size={18}/> هواتفي MY PHONES</div><h2>{mainTitle}</h2><p>{user?'سجّل أجهزتك، احتفظ بسجل الملكية، وأنجز عمليات البيع والشراء من منصة واحدة.':role==='merchant'?'تابع المخزون والصيانة والعقود والموظفين من مساحة عمل موحدة.':'نسخة عرض للتعرف على إجراءات المراجعة وإدارة السجلات.'}</p><button className="hero-button" onClick={()=>user?onAction('device'):navigate(role==='merchant'?'inventory':role==='officer'?'reports':'accounts')}>{user?'سجّل جهازًا جديدًا':'استعرض السجلات'} <ArrowLeft size={18}/></button></div><div className="hero-visual" aria-hidden="true"><img src={heroPhoto} alt=""/></div></section>
  <div className="stats-grid">{stats.map(s=><div className="stat-card" key={s.label}><div className="stat-top"><span className={'icon-tile '+s.color}><s.icon size={23} strokeWidth={1.8}/></span></div><div className="stat-label">{s.label}</div><strong className="stat-value">{s.value}</strong><p>{s.note}</p></div>)}</div>
  <section className="quick-section"><div className="section-head"><h2>إجراءات سريعة</h2></div><div className="quick-grid">{quick.map(q=><button key={q.name} className="quick-card" onClick={q.run}><span className={'icon-tile '+q.color}><q.icon size={21}/></span><span><b>{q.name}</b><small>{q.detail}</small></span><ChevronLeft size={18} className="quick-arrow"/></button>)}</div></section>
  <div className="bottom-grid">{user?<DevicesPanel devices={devices} compact onSelect={onDevice} onAll={()=>navigate('devices')}/>:<RecordsPanel items={records[role==='merchant'?'inventory':role==='officer'?'reports':'accounts']||[]} onSelect={onRecord} compact/>}
    <section className="panel activity-panel"><div className="panel-heading"><div><h2>آخر النشاطات</h2><p>أحدث التحديثات التجريبية</p></div></div><div className="activity-list"><div className="activity"><span className="icon-tile green"><CircleCheck size={19}/></span><div><b>{user?'تم توثيق جهاز تجريبي':'تم إنشاء سجل تجريبي'}</b><small>18 ديسمبر 2026</small></div></div><div className="activity"><span className="icon-tile blue"><FileSignature size={19}/></span><div><b>تم تحديث السجل</b><small>16 ديسمبر 2026</small></div></div><div className="activity"><span className="icon-tile purple"><ShieldCheck size={19}/></span><div><b>الحساب جاهز للعرض</b><small>15 ديسمبر 2026</small></div></div></div></section>
  </div>
 </>
}
function navigationQuick(role:Role,navigate:(v:View)=>void){return (role==='officer'?[
 {name:'البلاغات المخصصة',detail:'استعراض سجلات المحاكاة',icon:ClipboardCheck,color:'blue',run:()=>navigate('reports')},
 {name:'الأجهزة المستردة',detail:'مراجعة سجلات العرض',icon:Smartphone,color:'green',run:()=>navigate('recovered')}
 ]:[
 {name:'الحسابات',detail:'طلبات التسجيل التجريبية',icon:Users,color:'blue',run:()=>navigate('accounts')},
 {name:'التجار',detail:'استعراض المتاجر التجريبية',icon:Store,color:'green',run:()=>navigate('stores')},
 {name:'البلاغات',detail:'مراجعة السجلات التجريبية',icon:ShieldAlert,color:'orange',run:()=>navigate('reports')}
 ])}
