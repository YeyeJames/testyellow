
import { Therapist, Treatment, Appointment, User } from './types';

export const INITIAL_THERAPISTS: Therapist[] = [
  { id: 't1', name: '陳醫師' },
  { id: 't2', name: '林物理治療師' },
  { id: 't3', name: '王職能治療師' },
];

export const INITIAL_TREATMENTS: Treatment[] = [
  { id: 'tr1', name: '徒手治療 (30min)', patientPrice: 1200, therapist_fee: 600, durationMinutes: 30 },
  { id: 'tr2', name: '震波治療', patientPrice: 2000, therapistFee: 1000, durationMinutes: 20 },
  { id: 'tr3', name: '衛福部方案 (手續費)', patientPrice: 200, therapistFee: 1260, durationMinutes: 45 },
  { id: 'tr4', name: '一般復健', patientPrice: 200, therapistFee: 100, durationMinutes: 60 },
].map(t => ({
  ...t,
  therapistFee: (t as any).therapist_fee || (t as any).therapistFee // 處理過渡期 key
})) as Treatment[];

export const INITIAL_USERS: User[] = [
  { id: 'u1', username: 'jiale', password: 'jiale', name: '管理員', role: 'admin' },
  { id: 'u2', username: 'staff', password: 'staff', name: '櫃檯人員', role: 'staff' },
];

const today = new Date().toISOString().split('T')[0];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    patientName: '張大山',
    patientPhone: '0912-345-678',
    date: today,
    time: '09:00',
    therapistId: 't1',
    treatmentId: 'tr1',
    status: 'completed',
    patientPrice: 1200,
    therapistFee: 600,
    paidAmount: 1200,
    isPaid: true,
    createdAt: Date.now(),
  },
  {
    id: 'a2',
    patientName: '李小美',
    patientPhone: '0988-777-666',
    date: today,
    time: '10:30',
    therapistId: 't2',
    treatmentId: 'tr3',
    status: 'checked-in',
    patientPrice: 200,
    therapistFee: 1260,
    paidAmount: 0,
    isPaid: false,
    createdAt: Date.now(),
  }
];
