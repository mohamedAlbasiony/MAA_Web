import { LayoutDashboard, Smartphone, ScanSearch, FileSignature, ShieldAlert, Store, MessagesSquare, Settings, Boxes, Wrench, Users, ClipboardCheck, UserRound, ShieldCheck } from 'lucide-react';
import type { Device, RecordItem, Role, NavItem } from './types';

export const roleNames: Record<Role,string> = { user: 'مستخدم', merchant: 'تاجر', officer: 'ضابط — تجريبي', admin: 'مسؤول النظام' };
const home: NavItem = {id:'dashboard',label:'نظرة عامة',icon:LayoutDashboard};
const settings: NavItem = {id:'settings',label:'الإعدادات',icon:Settings};
export const navigation: Record<Role,NavItem[]> = {
  user:[home,{id:'devices',label:'أجهزتي',icon:Smartphone},{id:'check',label:'فحص جهاز',icon:ScanSearch},{id:'contracts',label:'العقود والفواتير',icon:FileSignature},{id:'reports',label:'بلاغاتي',icon:ShieldAlert},{id:'stores',label:'التجار المعتمدون',icon:Store},{id:'messages',label:'المحادثات',icon:MessagesSquare},settings],
  merchant:[home,{id:'inventory',label:'المخزون',icon:Boxes},{id:'check',label:'فحص الأجهزة',icon:ScanSearch},{id:'repair',label:'طلبات الصيانة',icon:Wrench},{id:'contracts',label:'العقود والفواتير',icon:FileSignature},{id:'employees',label:'الموظفون',icon:Users},{id:'messages',label:'المحادثات',icon:MessagesSquare},settings],
  officer:[home,{id:'reports',label:'البلاغات المخصصة',icon:ClipboardCheck},{id:'recovered',label:'الأجهزة المستردة',icon:Smartphone},settings],
  admin:[home,{id:'accounts',label:'مراجعة الحسابات',icon:UserRound},{id:'stores',label:'إدارة التجار',icon:Store},{id:'reports',label:'مراجعة البلاغات',icon:ShieldCheck},settings]
};
export const initialDevices: Device[] = [
  {id:'DEV-1042', name:'iPhone 15 Pro',color:'تيتانيوم طبيعي · 256 GB',identifier:'MAA-DEMO-1042',date:'18 ديسمبر 2026',status:'verified',tone:'graphite'},
  {id:'DEV-1086',name:'Samsung Galaxy S24',color:'أسود · 128 GB',identifier:'MAA-DEMO-1086',date:'11 ديسمبر 2026',status:'verified',tone:'blue'},
  {id:'DEV-1091',name:'iPad Air',color:'أزرق · 64 GB',identifier:'MAA-DEMO-1091',date:'15 ديسمبر 2026',status:'pending',tone:'mint'}
];
export const initialRecords: Partial<Record<import('./types').View,RecordItem[]>> = {
  contracts:[
    {id:'CT-1048',title:'عقد شراء جهاز',detail:'iPhone 15 Pro · متجر تجريبي',date:'18 ديسمبر 2026',status:'مكتمل',value:'36,000 ج.م'},
    {id:'CT-1032',title:'طلب نقل ملكية',detail:'Samsung Galaxy S24',date:'14 ديسمبر 2026',status:'قيد المراجعة',value:'24,500 ج.م'}
  ],
  reports:[{id:'RP-1020',title:'بلاغ فقد جهاز تجريبي',detail:'جهاز تجريبي · لا يشمل بيانات شخصية',date:'16 ديسمبر 2026',status:'قيد المراجعة'}],
  inventory:[
    {id:'IN-101',title:'iPhone 15',detail:'128 GB · جهاز جديد',date:'18 ديسمبر 2026',status:'متاح',value:'5 قطع'},
    {id:'IN-103',title:'Samsung Galaxy S24',detail:'256 GB · جهاز جديد',date:'17 ديسمبر 2026',status:'متاح',value:'3 قطع'},
    {id:'IN-107',title:'بطارية متوافقة',detail:'قطعة غيار',date:'13 ديسمبر 2026',status:'مخزون منخفض',value:'1 قطعة'}
  ],
  repair:[
    {id:'MR-1002',title:'Galaxy A55',detail:'فحص الشاشة',date:'18 ديسمبر 2026',status:'تحت الصيانة'},
    {id:'MR-1004',title:'iPhone 13',detail:'استبدال البطارية',date:'16 ديسمبر 2026',status:'جاهز للاستلام'}
  ],
  employees:[
    {id:'EMP-01',title:'موظف الشات',detail:'خدمة العملاء',date:'15 ديسمبر 2026',status:'نشط'},
    {id:'EMP-02',title:'موظف الصيانة',detail:'فني صيانة',date:'15 ديسمبر 2026',status:'نشط'},
    {id:'EMP-03',title:'موظف الفحص',detail:'فحص الأجهزة',date:'15 ديسمبر 2026',status:'نشط'}
  ],
  stores:[
    {id:'STR-01',title:'متجر التقنية — تجريبي',detail:'أجهزة وإكسسوارات',date:'ديسمبر 2026',status:'معتمد'},
    {id:'STR-02',title:'متجر الموبايل — تجريبي',detail:'بيع وصيانة',date:'ديسمبر 2026',status:'معتمد'}
  ],
  accounts:[{id:'AC-01',title:'طلب حساب تجريبي',detail:'مستخدم جديد',date:'18 ديسمبر 2026',status:'قيد المراجعة'},{id:'AC-02',title:'طلب تسجيل متجر',detail:'حساب تاجر',date:'17 ديسمبر 2026',status:'قيد المراجعة'}],
  recovered:[{id:'RC-01',title:'جهاز تجريبي 01',detail:'سجل استرداد تجريبي',date:'18 ديسمبر 2026',status:'قيد المراجعة'}],
};
