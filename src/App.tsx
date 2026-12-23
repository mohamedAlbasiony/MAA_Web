import { useState, type FormEvent } from 'react';
import { ArrowLeftRight, FileSignature, Plus, ShieldAlert, Smartphone, Wrench } from 'lucide-react';
import { Layout } from './components/Layout';
import { Badge, DeviceArt, DevicesPanel, Modal, PageHeader, RecordsPanel, Toast, deviceStatus } from './components/UI';
import { Dashboard } from './pages/Dashboard';
import { Landing } from './pages/Landing';
import { CheckPage, MessagesPage, SettingsPage, Welcome } from './pages/OtherPages';
import { initialDevices, initialRecords, navigation } from './data';
import type { Action, Device, RecordItem, Role, Submission, View } from './types';

const dateNow=()=>new Date().toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'});
const actionInfo:Record<Action,{title:string;first:string;second:string;third:string;view:View}>={
 device:{title:'تسجيل جهاز جديد',first:'اسم الجهاز والموديل',second:'اللون والسعة',third:'معرف تجريبي (اختياري)',view:'devices'},
 transfer:{title:'طلب نقل ملكية تجريبي',first:'الجهاز (اسم أو معرف تجريبي)',second:'اسم المشتري التجريبي',third:'السعر المقترح',view:'contracts'},
 report:{title:'تقديم بلاغ تجريبي',first:'اسم الجهاز التجريبي',second:'وصف مختصر للحالة',third:'تاريخ الفقد (اختياري)',view:'reports'},
 repair:{title:'طلب صيانة تجريبي',first:'نوع الجهاز',second:'وصف المشكلة',third:'ملاحظات (اختياري)',view:'repair'},
 inventory:{title:'إضافة صنف تجريبي',first:'اسم الصنف',second:'المواصفات',third:'الكمية',view:'inventory'},
 employee:{title:'إضافة موظف تجريبي',first:'اسم العرض',second:'الدور',third:'ملاحظات (اختياري)',view:'employees'}
};
const descriptions:Partial<Record<View,string>>={contracts:'تابع عقود البيع والشراء والفواتير التجريبية.',reports:'عرض ومراجعة البلاغات التجريبية فقط.',stores:'استعرض المتاجر المعتمدة في نموذج العرض.',inventory:'متابعة الأجهزة وقطع الغيار والأصناف المتاحة.',repair:'متابعة طلبات الصيانة وحالتها.',employees:'إدارة فريق المحل في بيئة العرض.',accounts:'مراجعة طلبات الحسابات التجريبية.',recovered:'عرض سجلات الأجهزة المستردة التجريبية.'};

export function App(){
 const [role,setRole]=useState<Role>('user');const [view,setView]=useState<View>('dashboard');
 const [home,setHome]=useState(true);const [welcome,setWelcome]=useState(false);const [devices,setDevices]=useState(initialDevices);
 const [records,setRecords]=useState(initialRecords);const [action,setAction]=useState<Action|null>(null);
 const [device,setDevice]=useState<Device|null>(null);const [record,setRecord]=useState<RecordItem|null>(null);const [toast,setToast]=useState('');
 const navigate=(v:View)=>{setView(v);window.scrollTo({top:0,behavior:'instant'})};
 const changeRole=(r:Role)=>{setRole(r);navigate('dashboard');setAction(null);setDevice(null);setRecord(null)};
 const submit=(a:Action,input:Submission)=>{
  const id=Date.now().toString(36).toUpperCase().slice(-6);
  if(a==='device'){setDevices(old=>[{id:'DEV-'+id,name:input.title,color:input.detail,identifier:input.extra||'MAA-DEMO-'+id,date:dateNow(),status:'pending',tone:'blue'},...old])}
  else { const v=actionInfo[a].view;setRecords(old=>({...old,[v]:[{id:'DEMO-'+id,title:input.title,detail:input.detail,date:dateNow(),status:a==='inventory'?'متاح':a==='employee'?'نشط':'قيد المراجعة',value:a==='transfer'&&input.extra?input.extra+' ج.م':a==='inventory'?input.extra+' قطع':undefined},...(old[v]||[])]}))}
  setAction(null);navigate(actionInfo[a].view);setToast('تمت إضافة السجل التجريبي بنجاح.');
 };
 const goHome=()=>{setHome(true);setWelcome(false);window.scrollTo(0,0)};
 const enter=(r:Role,target:View='dashboard')=>{changeRole(r);navigate(target);setHome(false);setWelcome(false)};
 if(home)return <Landing onLogin={()=>{setHome(false);setWelcome(true);window.scrollTo(0,0)}} onDemo={enter}/>;
 if(welcome)return <Welcome onEnter={enter} onHome={goHome}/>;
 const recordAction:Partial<Record<View,Action>>={contracts:'transfer',reports:'report',inventory:'inventory',repair:'repair',employees:'employee'};
 const allowedAction=recordAction[view]&&((role==='user'&&['contracts','reports'].includes(view))||(role==='merchant'&&['contracts','inventory','repair','employees'].includes(view)))?recordAction[view]:undefined;
 return <Layout role={role} view={view} onNavigate={navigate} onRole={changeRole} onExit={()=>setWelcome(true)} onHome={goHome}>
  {view==='dashboard'?<Dashboard role={role} devices={devices} records={records} navigate={navigate} onAction={setAction} onDevice={setDevice} onRecord={setRecord}/>:view==='devices'?<><PageHeader title="أجهزتي" description="عرض الأجهزة المسجلة وإدارة بياناتها." actions={<button className="primary-button" onClick={()=>setAction('device')}><Plus size={20}/> تسجيل جهاز</button>}/><DevicesPanel devices={devices} onSelect={setDevice}/></>:view==='check'?<CheckPage devices={devices}/>:view==='messages'?<MessagesPage/>:view==='settings'?<SettingsPage role={role} onSave={()=>setToast('تم تطبيق التفضيلات في العرض.')}/>:<><PageHeader title={navigation[role].find(n=>n.id===view)?.label||'السجلات'} description={descriptions[view]||''} actions={allowedAction?<button className="primary-button" onClick={()=>setAction(allowedAction)}><Plus size={19}/>{actionInfo[allowedAction].title}</button>:undefined}/><RecordsPanel key={view} items={records[view]||[]} onSelect={setRecord}/></>}
  {action&&<ActionForm action={action} onClose={()=>setAction(null)} onSubmit={input=>submit(action,input)}/>}
  {device&&<Modal title="تفاصيل الجهاز" onClose={()=>setDevice(null)}><div className="device-detail"><DeviceArt tone={device.tone}/><div><h3 dir="ltr">{device.name}</h3><p>{device.color}</p><Badge status={deviceStatus[device.status]}/></div></div><dl className="details"><dt>المعرف الداخلي</dt><dd dir="ltr">{device.id}</dd><dt>المعرف التجريبي</dt><dd dir="ltr">{device.identifier}</dd><dt>التسجيل</dt><dd>{device.date}</dd></dl><p className="fine-print">سجل محاكاة لا يثبت ملكية جهاز حقيقي.</p><div className="modal-actions"><button className="secondary-button" onClick={()=>setDevice(null)}>إغلاق</button>{role==='user'&&<button className="primary-button" onClick={()=>{setDevice(null);setAction('transfer')}}><ArrowLeftRight size={18}/> طلب نقل ملكية</button>}</div></Modal>}
  {record&&<Modal title="تفاصيل السجل" onClose={()=>setRecord(null)}><h3>{record.title}</h3><p>{record.detail}</p><Badge status={record.status}/><dl className="details"><dt>رقم السجل</dt><dd dir="ltr">{record.id}</dd><dt>التاريخ</dt><dd>{record.date}</dd>{record.value&&<><dt>القيمة</dt><dd>{record.value}</dd></>}</dl><p className="fine-print">هذه بيانات محاكاة ولا تمثل مستندًا أو بلاغًا رسميًا.</p><button className="secondary-button wide" onClick={()=>setRecord(null)}>إغلاق</button></Modal>}
  {toast&&<Toast message={toast} onClose={()=>setToast('')}/>}
 </Layout>
}
function ActionForm({action,onClose,onSubmit}:{action:Action;onClose:()=>void;onSubmit:(v:Submission)=>void}){
 const [title,setTitle]=useState('');const [detail,setDetail]=useState('');const [extra,setExtra]=useState('');const config=actionInfo[action];const Icon=action==='device'?Smartphone:action==='transfer'?FileSignature:action==='report'?ShieldAlert:action==='repair'?Wrench:Plus;
 const submit=(e:FormEvent)=>{e.preventDefault();if(title.trim()&&detail.trim())onSubmit({title:title.trim(),detail:detail.trim(),extra:extra.trim()})};
 return <Modal title={config.title} onClose={onClose}><form className="action-form" onSubmit={submit}><p className="fine-print">استخدم بيانات تجريبية فقط. لن تُرسل المعلومات إلى أي جهة.</p><label>{config.first}<input autoFocus required value={title} onChange={e=>setTitle(e.target.value)} maxLength={100}/></label><label>{config.second}<input required value={detail} onChange={e=>setDetail(e.target.value)} maxLength={150}/></label><label>{config.third}<input value={extra} onChange={e=>setExtra(e.target.value)} type={['transfer','inventory'].includes(action)?'number':'text'} min="0" required={action==='inventory'}/></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>إلغاء</button><button className="primary-button"><Icon size={18}/> حفظ تجريبي</button></div></form></Modal>
}
