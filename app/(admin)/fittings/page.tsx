'use client';

import React, { useMemo, useState } from 'react';
import { CalendarClock, MapPin, Plus, Video, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_TYPE_LABELS,
  toPersianDigits,
  type AppointmentStatus,
  type AppointmentType,
} from '@/src/types/maison';

export default function FittingsPage() {
  const {
    appointments,
    adminSearch,
    settings,
    bookAppointment,
    updateAppointmentStatus,
    getCustomerById,
  } = useMaison();

  const [typeFilter, setTypeFilter] = useState<'ALL' | AppointmentType>('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [type, setType] = useState<AppointmentType>('IN_PERSON');
  const [dateFa, setDateFa] = useState('۱۴۰۴/۰۹/۱۲');
  const [timeSlot, setTimeSlot] = useState('۱۶:۰۰');
  const [purpose, setPurpose] = useState('پرو اول لباس سفارشی');
  const [stylistName, setStylistName] = useState(settings.managerName);
  const [notes, setNotes] = useState('');

  const filtered = useMemo(() => {
    const q = adminSearch.trim();
    return appointments.filter((a) => {
      const matchType = typeFilter === 'ALL' || a.type === typeFilter;
      const customer = getCustomerById(a.customerId);
      const matchQuery =
        !q ||
        a.bookingCode.includes(q) ||
        a.purpose.includes(q) ||
        (customer?.fullName.includes(q) ?? false);
      return matchType && matchQuery;
    });
  }, [appointments, typeFilter, adminSearch, getCustomerById]);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) return;
    bookAppointment({
      customerName,
      customerPhone: customerPhone || '۰۹۱۲۰۰۰۰۰۰۰',
      customerCity,
      type,
      dateFa,
      timeSlot,
      purpose,
      stylistName,
      notes,
    });
    setShowAddModal(false);
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#27131D]">نوبت‌های پرو و مشاوره</h1>
          <p className="mt-1 text-xs text-[#7E5A6B]">
            برنامه‌ریزی جلسات پرو حضوری در مزون و مشاوره‌های ویدیویی آنلاین با مشتریان
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-4 text-xs font-bold text-white shadow-md shadow-[#9D174D]/25 transition hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          <span>ثبت نوبت جدید</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="card-pearl rounded-3xl p-4">
          <div className="text-xs text-[#7E5A6B]">کل نوبت‌های ثبت‌شده</div>
          <div className="mt-1 text-xl font-bold text-[#27131D] tabular-nums">
            {toPersianDigits(appointments.length)}
          </div>
        </div>
        <div className="card-pearl rounded-3xl p-4">
          <div className="text-xs text-[#7E5A6B]">پرو حضوری در مزون</div>
          <div className="mt-1 text-xl font-bold text-[#9D174D] tabular-nums">
            {toPersianDigits(appointments.filter((a) => a.type === 'IN_PERSON').length)}
          </div>
        </div>
        <div className="card-pearl rounded-3xl p-4">
          <div className="text-xs text-[#7E5A6B]">مشاوره ویدیویی آنلاین</div>
          <div className="mt-1 text-xl font-bold text-[#27131D] tabular-nums">
            {toPersianDigits(appointments.filter((a) => a.type === 'ONLINE_VIDEO').length)}
          </div>
        </div>
        <div className="card-pearl rounded-3xl p-4">
          <div className="text-xs text-[#7E5A6B]">در انتظار تأیید</div>
          <div className="mt-1 text-xl font-bold text-[#B45309] tabular-nums">
            {toPersianDigits(appointments.filter((a) => a.status === 'PENDING').length)}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: 'ALL', label: 'همه نوبت‌ها' },
            { key: 'IN_PERSON', label: APPOINTMENT_TYPE_LABELS.IN_PERSON },
            { key: 'ONLINE_VIDEO', label: APPOINTMENT_TYPE_LABELS.ONLINE_VIDEO },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setTypeFilter(tab.key)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition ${
              typeFilter === tab.key
                ? 'bg-[#9D174D] text-white'
                : 'border border-[#F5DCE5] bg-white text-[#7E5A6B] hover:border-[#EBC9BE]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Appointments Table */}
      <div className="card-pearl overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-[#F5DCE5] bg-[#FFF5F8] text-[#7E5A6B]">
              <tr>
                <th className="px-4 py-3.5 text-start font-medium">کد نوبت</th>
                <th className="px-4 py-3.5 text-start font-medium">مشتری و موضوع</th>
                <th className="px-4 py-3.5 text-start font-medium">نوع جلسه</th>
                <th className="px-4 py-3.5 text-start font-medium">تاریخ و ساعت</th>
                <th className="px-4 py-3.5 text-start font-medium">استایلیست مسئول</th>
                <th className="px-4 py-3.5 text-start font-medium">وضعیت نوبت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8E7EE]">
              {filtered.map((apt) => {
                const customer = getCustomerById(apt.customerId);
                return (
                  <tr key={apt.id} className="transition hover:bg-[#FFF9FB]">
                    <td className="px-4 py-3.5 font-bold text-[#27131D] tabular-nums">
                      {apt.bookingCode}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-[#27131D]">{customer?.fullName}</div>
                      <div className="mt-0.5 text-[11px] text-[#7E5A6B]">{apt.purpose}</div>
                      {apt.notes && (
                        <div className="mt-0.5 text-[11px] text-[#9D174D]">یادداشت: {apt.notes}</div>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1.5 text-[#5F4050]">
                        {apt.type === 'IN_PERSON' ? (
                          <MapPin className="h-3.5 w-3.5 text-[#9D174D]" />
                        ) : (
                          <Video className="h-3.5 w-3.5 text-[#9D174D]" />
                        )}
                        {APPOINTMENT_TYPE_LABELS[apt.type]}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#27131D] tabular-nums whitespace-nowrap">
                      {apt.dateFa} · {apt.timeSlot}
                    </td>
                    <td className="px-4 py-3.5 text-[#5F4050]">{apt.stylistName}</td>
                    <td className="px-4 py-3.5">
                      <select
                        value={apt.status}
                        onChange={(e) =>
                          updateAppointmentStatus(apt.id, e.target.value as AppointmentStatus)
                        }
                        className="rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-2.5 py-1.5 text-xs font-medium text-[#27131D] outline-none focus:border-[#BE185D]"
                      >
                        {(Object.keys(APPOINTMENT_STATUS_LABELS) as AppointmentStatus[]).map(
                          (st) => (
                            <option key={st} value={st}>
                              {APPOINTMENT_STATUS_LABELS[st]}
                            </option>
                          )
                        )}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Appointment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#27131D]/30 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-lg rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#F5DCE5] pb-3">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-[#9D174D]" />
                <h3 className="text-base font-bold text-[#27131D]">ثبت نوبت پرو و مشاوره جدید</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7E5A6B] hover:bg-[#FCE7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleBook} className="space-y-3.5 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="نام و نام خانوادگی مشتری"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="شماره تماس"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as AppointmentType)}
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                >
                  <option value="IN_PERSON">{APPOINTMENT_TYPE_LABELS.IN_PERSON}</option>
                  <option value="ONLINE_VIDEO">{APPOINTMENT_TYPE_LABELS.ONLINE_VIDEO}</option>
                </select>
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  placeholder="شهر"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  value={dateFa}
                  onChange={(e) => setDateFa(e.target.value)}
                  placeholder="تاریخ (۱۴۰۴/۰۹/۱۲)"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                />
                <input
                  type="text"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  placeholder="ساعت (۱۶:۰۰)"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                />
                <input
                  type="text"
                  value={stylistName}
                  onChange={(e) => setStylistName(e.target.value)}
                  placeholder="استایلیست"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
              </div>

              <input
                type="text"
                required
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="موضوع جلسه (مثلاً پرو دوم پیراهن شب)"
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
              />

              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="یادداشت تکمیلی..."
                className="w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] p-3 outline-none focus:border-[#BE185D]"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#9D174D] py-3 text-xs font-bold text-white"
              >
                ثبت نوبت در تقویم
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
