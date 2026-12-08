'use client';

import React, { useState } from 'react';
import { Plus, Save, Trash2, Users } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';

export default function SettingsPage() {
  const { settings, updateSettings } = useMaison();
  const [form, setForm] = useState(settings);
  const [newStaff, setNewStaff] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
  };

  const handleAddStaff = () => {
    const clean = newStaff.trim();
    if (!clean || form.tailorStaff.includes(clean)) return;
    const updated = [...form.tailorStaff, clean];
    setForm({ ...form, tailorStaff: updated });
    updateSettings({ tailorStaff: updated });
    setNewStaff('');
  };

  const handleRemoveStaff = (name: string) => {
    const updated = form.tailorStaff.filter((s) => s !== name);
    setForm({ ...form, tailorStaff: updated });
    updateSettings({ tailorStaff: updated });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#27131D]">تنظیمات مزون و تیم کارگاه</h1>
        <p className="mt-1 text-xs text-[#7E5A6B]">
          مدیریت اطلاعات هویتی مزون، راه‌های ارتباطی، ساعات پذیرش و لیست اعضای کارگاه دوخت
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="card-pearl space-y-4 rounded-3xl p-6 lg:col-span-7">
          <h2 className="text-base font-bold text-[#27131D]">اطلاعات هویتی و تماس مزون</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-[#7E5A6B]">نام مزون</label>
              <input
                type="text"
                value={form.maisonName}
                onChange={(e) => setForm({ ...form, maisonName: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-sm outline-none focus:border-[#BE185D]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#7E5A6B]">شعار برند</label>
              <input
                type="text"
                value={form.taglineFa}
                onChange={(e) => setForm({ ...form, taglineFa: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-sm outline-none focus:border-[#BE185D]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-[#7E5A6B]">نشانی و نحوه پذیرش</label>
            <input
              type="text"
              value={form.addressFa}
              onChange={(e) => setForm({ ...form, addressFa: e.target.value })}
              className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-sm outline-none focus:border-[#BE185D]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-[#7E5A6B]">شماره تلفن مزون</label>
              <input
                type="text"
                value={form.phoneFa}
                onChange={(e) => setForm({ ...form, phoneFa: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-sm outline-none focus:border-[#BE185D] tabular-nums"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#7E5A6B]">ساعات کاری</label>
              <input
                type="text"
                value={form.workingHoursFa}
                onChange={(e) => setForm({ ...form, workingHoursFa: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-sm outline-none focus:border-[#BE185D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-[#7E5A6B]">نام مدیر مزون</label>
              <input
                type="text"
                value={form.managerName}
                onChange={(e) => setForm({ ...form, managerName: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-xs outline-none focus:border-[#BE185D]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#7E5A6B]">سمت مدیر</label>
              <input
                type="text"
                value={form.managerRole}
                onChange={(e) => setForm({ ...form, managerRole: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-xs outline-none focus:border-[#BE185D]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#7E5A6B]">عنوان دوره فعال کارگاه</label>
              <input
                type="text"
                value={form.activeStudioLabel}
                onChange={(e) => setForm({ ...form, activeStudioLabel: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-xs outline-none focus:border-[#BE185D]"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-6 py-2.5 text-xs font-bold text-white shadow-md"
            >
              <Save className="h-4 w-4" />
              <span>ذخیره تنظیمات مزون</span>
            </button>
          </div>
        </form>

        <div className="card-pearl space-y-4 rounded-3xl p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#9D174D]" />
            <h2 className="text-base font-bold text-[#27131D]">اعضای تیم کارگاه دوخت</h2>
          </div>
          <p className="text-xs text-[#7E5A6B]">
            این لیست در صفحه «خط تولید و کارگاه» برای ارجاع سفارش‌ها به خیاطان و سنگ‌دوزان نمایش داده
            می‌شود.
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={newStaff}
              onChange={(e) => setNewStaff(e.target.value)}
              placeholder="نام و تخصص همکار جدید..."
              className="h-10 flex-1 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 text-xs outline-none focus:border-[#BE185D]"
            />
            <button
              type="button"
              onClick={handleAddStaff}
              className="inline-flex items-center gap-1 rounded-full bg-[#9D174D] px-4 text-xs font-bold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>افزودن</span>
            </button>
          </div>

          <div className="space-y-2">
            {form.tailorStaff.map((member) => (
              <div
                key={member}
                className="flex items-center justify-between rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-[#27131D]">{member}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveStaff(member)}
                  className="text-[#7E5A6B] hover:text-[#E11D48]"
                  aria-label="حذف عضو"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
