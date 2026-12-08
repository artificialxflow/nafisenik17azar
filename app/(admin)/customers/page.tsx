'use client';

import React, { useMemo, useState } from 'react';
import { Phone, Plus, Ruler, Save, UserPlus, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  CUSTOMER_TIER_LABELS,
  PRODUCTION_STAGE_LABELS,
  formatToman,
  toPersianDigits,
  type CustomerTier,
} from '@/src/types/maison';

export default function CustomersPage() {
  const {
    customers,
    orders,
    adminSearch,
    addCustomer,
    saveMeasurements,
    getLatestMeasurement,
  } = useMaison();

  const [selectedId, setSelectedId] = useState<string>(customers[0]?.id ?? '');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCity, setNewCity] = useState('تهران');
  const [newTier, setNewTier] = useState<CustomerTier>('SPECIAL');
  const [newNote, setNewNote] = useState('');

  const filteredCustomers = useMemo(() => {
    const q = adminSearch.trim();
    if (!q) return customers;
    return customers.filter(
      (c) => c.fullName.includes(q) || c.phone.includes(q) || c.city.includes(q)
    );
  }, [customers, adminSearch]);

  const selectedCustomer =
    customers.find((c) => c.id === selectedId) ?? filteredCustomers[0] ?? null;

  const latestMeas = selectedCustomer ? getLatestMeasurement(selectedCustomer.id) : undefined;

  const [editMeas, setEditMeas] = useState<{
    customerId: string;
    bustCm: string;
    waistCm: string;
    hipCm: string;
    shoulderCm: string;
    sleeveCm: string;
    lengthCm: string;
    heightCm: string;
    fitNote: string;
  } | null>(null);

  const activeForm =
    editMeas && selectedCustomer && editMeas.customerId === selectedCustomer.id
      ? editMeas
      : {
          customerId: selectedCustomer?.id ?? '',
          bustCm: String(latestMeas?.bustCm ?? 90),
          waistCm: String(latestMeas?.waistCm ?? 68),
          hipCm: String(latestMeas?.hipCm ?? 96),
          shoulderCm: String(latestMeas?.shoulderCm ?? 39),
          sleeveCm: String(latestMeas?.sleeveCm ?? 59),
          lengthCm: String(latestMeas?.lengthCm ?? 142),
          heightCm: String(latestMeas?.heightCm ?? 167),
          fitNote: latestMeas?.fitNote ?? '',
        };

  const updateMeasField = (key: keyof typeof activeForm, val: string) => {
    setEditMeas({ ...activeForm, [key]: val });
  };

  const handleSaveMeas = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return;
    saveMeasurements({
      customerId: selectedCustomer.id,
      label: 'به‌روزرسانی پرونده سایز در پنل مدیریت',
      bustCm: Number(activeForm.bustCm) || 90,
      waistCm: Number(activeForm.waistCm) || 68,
      hipCm: Number(activeForm.hipCm) || 96,
      shoulderCm: Number(activeForm.shoulderCm) || 39,
      sleeveCm: Number(activeForm.sleeveCm) || 59,
      lengthCm: Number(activeForm.lengthCm) || 142,
      heightCm: Number(activeForm.heightCm) || 167,
      fitNote: activeForm.fitNote,
    });
    setEditMeas(null);
  };

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = addCustomer({
      fullName: newName,
      phone: newPhone || '۰۹۱۲۰۰۰۰۰۰۰',
      city: newCity,
      tier: newTier,
      stylistNote: newNote,
    });
    setSelectedId(created.id);
    setShowAddModal(false);
    setNewName('');
    setNewPhone('');
    setNewNote('');
  };

  const customerOrders = selectedCustomer
    ? orders.filter((o) => o.customerId === selectedCustomer.id)
    : [];
  const customerTotalPurchase = customerOrders.reduce((s, o) => s + o.totalToman, 0);
  const customerPaid = customerOrders.reduce((s, o) => s + o.paidToman, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#27131D]">مدیریت مشتریان و آرشیو سایزها</h1>
          <p className="mt-1 text-xs text-[#7E5A6B]">
            پرونده کامل مشتریان مزون، سوابق خرید، مانده حساب و اندازه‌های دقیق بدن
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-4 text-xs font-bold text-white shadow-md shadow-[#9D174D]/25 transition hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          <span>افزودن مشتری جدید</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Customer Directory List */}
        <div className="space-y-2.5 lg:col-span-4">
          {filteredCustomers.map((customer) => {
            const active = selectedCustomer?.id === customer.id;
            const cOrders = orders.filter((o) => o.customerId === customer.id);
            const spent = cOrders.reduce((s, o) => s + o.totalToman, 0);

            return (
              <button
                key={customer.id}
                type="button"
                onClick={() => {
                  setSelectedId(customer.id);
                  setEditMeas(null);
                }}
                className={`w-full rounded-2xl border p-4 text-start transition ${
                  active
                    ? 'border-[#9D174D] bg-[#9D174D] text-white shadow-md'
                    : 'card-pearl hover:border-[#EBC9BE]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold">{customer.fullName}</span>
                  <span
                    className={`text-[11px] font-medium ${
                      active ? 'text-[#FBCFE8]' : 'text-[#9D174D]'
                    }`}
                  >
                    {CUSTOMER_TIER_LABELS[customer.tier]}
                  </span>
                </div>
                <div
                  className={`mt-1.5 flex items-center justify-between text-xs tabular-nums ${
                    active ? 'text-[#FCE7F3]' : 'text-[#7E5A6B]'
                  }`}
                >
                  <span>
                    {customer.city} · {customer.phone}
                  </span>
                  <span>{toPersianDigits(cOrders.length)} سفارش</span>
                </div>
                <div
                  className={`mt-2 text-[11px] font-medium tabular-nums ${
                    active ? 'text-[#FBCFE8]' : 'text-[#5F4050]'
                  }`}
                >
                  مجموع خرید: {formatToman(spent)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Customer Profile + Measurements */}
        {selectedCustomer && (
          <div className="space-y-6 lg:col-span-8">
            <div className="card-pearl rounded-3xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F5DCE5] pb-5">
                <div>
                  <div className="text-xs font-medium text-[#9D174D]">
                    {CUSTOMER_TIER_LABELS[selectedCustomer.tier]} · عضویت از{' '}
                    {selectedCustomer.createdAt}
                  </div>
                  <h2 className="mt-1 text-xl font-bold text-[#27131D]">
                    {selectedCustomer.fullName}
                  </h2>
                  <div className="mt-1.5 flex items-center gap-3 text-xs text-[#7E5A6B] tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-[#9D174D]" />
                      {selectedCustomer.phone}
                    </span>
                    <span>·</span>
                    <span>شهر: {selectedCustomer.city}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-end tabular-nums">
                  <div className="rounded-xl bg-[#FFF5F8] px-3.5 py-2">
                    <div className="text-[11px] text-[#7E5A6B]">کل خریدها</div>
                    <div className="text-xs font-bold text-[#27131D]">
                      {formatToman(customerTotalPurchase)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FFF5F8] px-3.5 py-2">
                    <div className="text-[11px] text-[#7E5A6B]">مانده حساب</div>
                    <div className="text-xs font-bold text-[#9D174D]">
                      {formatToman(Math.max(0, customerTotalPurchase - customerPaid))}
                    </div>
                  </div>
                </div>
              </div>

              {selectedCustomer.stylistNote && (
                <p className="mt-4 rounded-xl bg-[#FFF5F8] p-3.5 text-xs leading-6 text-[#5F4050]">
                  <strong className="text-[#27131D]">یادداشت استایلیست: </strong>
                  {selectedCustomer.stylistNote}
                </p>
              )}

              {/* Body Measurements Editor */}
              <form onSubmit={handleSaveMeas} className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#27131D]">
                    <Ruler className="h-4 w-4 text-[#9D174D]" />
                    <span>پرونده اندازه‌های دقیق بدن (سانتی‌متر)</span>
                  </div>
                  <span className="text-[11px] text-[#7E5A6B]">
                    آخرین ثبت: {latestMeas?.recordedAt ?? 'ثبت جدید'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { key: 'bustCm' as const, label: 'دور سینه' },
                    { key: 'waistCm' as const, label: 'دور کمر' },
                    { key: 'hipCm' as const, label: 'دور باسن' },
                    { key: 'shoulderCm' as const, label: 'عرض سرشانه' },
                    { key: 'sleeveCm' as const, label: 'قد آستین' },
                    { key: 'lengthCm' as const, label: 'قد لباس' },
                    { key: 'heightCm' as const, label: 'قد کل' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="mb-1 block text-[11px] text-[#7E5A6B]">{field.label}</label>
                      <input
                        type="number"
                        value={activeForm[field.key]}
                        onChange={(e) => updateMeasField(field.key, e.target.value)}
                        className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-sm font-bold text-[#27131D] outline-none focus:border-[#BE185D] tabular-nums"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-3">
                  <label className="mb-1 block text-[11px] text-[#7E5A6B]">
                    یادداشت اختصاصی الگو و تن‌خور
                  </label>
                  <input
                    type="text"
                    value={activeForm.fitNote}
                    onChange={(e) => updateMeasField('fitNote', e.target.value)}
                    placeholder="مثلاً: فرم شانه استاندارد، کمر جذب‌تر..."
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-xs outline-none focus:border-[#BE185D]"
                  />
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#9D174D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#BE185D]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>ذخیره پرونده اندازه‌ها</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Customer Orders History */}
            <div className="card-pearl rounded-3xl p-6">
              <h3 className="mb-4 text-sm font-bold text-[#27131D]">
                سوابق سفارش‌های {selectedCustomer.fullName}
              </h3>
              {customerOrders.length === 0 ? (
                <p className="text-xs text-[#7E5A6B]">هنوز سفارشی برای این مشتری ثبت نشده است.</p>
              ) : (
                <div className="space-y-2.5">
                  {customerOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-4 py-3 text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#27131D]">{ord.garmentTitle}</span>
                        <span className="mx-2 text-[#7E5A6B]">·</span>
                        <span className="text-[#7E5A6B] tabular-nums">{ord.orderCode}</span>
                      </div>
                      <div className="flex items-center gap-3 tabular-nums">
                        <span className="text-[#9D174D]">{PRODUCTION_STAGE_LABELS[ord.stage]}</span>
                        <span className="font-bold text-[#27131D]">
                          {formatToman(ord.totalToman)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#27131D]/30 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-md rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#F5DCE5] pb-3">
              <div className="flex items-center gap-2">
                <UserPlus className="h-4 w-4 text-[#9D174D]" />
                <h3 className="text-base font-bold text-[#27131D]">افزودن مشتری جدید</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7E5A6B] hover:bg-[#FCE7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddCustomer} className="space-y-3.5 text-sm">
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="نام و نام خانوادگی"
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="شماره تماس"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                />
                <input
                  type="text"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  placeholder="شهر"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
              </div>
              <select
                value={newTier}
                onChange={(e) => setNewTier(e.target.value as CustomerTier)}
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
              >
                <option value="STANDARD">{CUSTOMER_TIER_LABELS.STANDARD}</option>
                <option value="SPECIAL">{CUSTOMER_TIER_LABELS.SPECIAL}</option>
                <option value="ROYAL">{CUSTOMER_TIER_LABELS.ROYAL}</option>
              </select>
              <textarea
                rows={2}
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="یادداشت استایلیست درباره سلیقه و استایل مشتری..."
                className="w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] p-3 outline-none focus:border-[#BE185D]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#9D174D] py-3 text-xs font-bold text-white"
              >
                ثبت در باشگاه مشتریان
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
