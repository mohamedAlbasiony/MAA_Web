import type { LucideIcon } from 'lucide-react';
export type Role = 'user' | 'merchant' | 'officer' | 'admin';
export type View = 'dashboard' | 'devices' | 'check' | 'contracts' | 'reports' | 'stores' | 'messages' | 'inventory' | 'repair' | 'employees' | 'accounts' | 'recovered' | 'settings';
export type Device = { id: string; name: string; color: string; identifier: string; date: string; status: 'verified' | 'pending' | 'reported'; tone: 'blue' | 'graphite' | 'mint' };
export type RecordItem = { id: string; title: string; detail: string; date: string; status: string; value?: string };
export type NavItem = { id: View; label: string; icon: LucideIcon };
export type Action = 'device' | 'transfer' | 'report' | 'repair' | 'inventory' | 'employee';
export type Submission = { title: string; detail: string; extra: string };
