'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Ruler } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { formatToman, toPersianDigits } from '@/src/types/maison';
import { getFabricSwatch } from '@/lib/swatches';
import {
  MeasurementDiagram,
  type MeasurementZoneKey,
} from '@/components/MeasurementDiagram';

const COLOR_OPTIONS = [
  'رزگلد شامپاینی',
  'عاجی استخوانی',
  'مشکی مخملی',
  'سفید صدفی',
  'صورتی ابریشمی',
  'برنزی گرم',
];

export default function BespokePage() {
  const { bespokeOptions, bespokeFabrics, addOrder } = useMaison();

  const activeOptions = bespokeOptions.filter((o) => o.active);
  const [selectedOptionId, setSelectedOptionId] = useState(activeOptions[0]?.id ?? '');
  const [fabricChoice, setFabricChoice] = useState(bespokeFabrics[0] ?? 'ساتن ابریشم درجه یک');
  const [colorChoice, setColorChoice] = useState(COLOR_OPTIONS[0]);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [dueDateFa, setDueDateFa] = useState('۱۴۰۴/۰۹/۲۵');
  const [atelierNote, setAtelierNote] = useState('');

  const [bustCm, setBustCm] = useState('90');
  const [waistCm, setWaistCm] = useState('68');
  const [hipCm, setHipCm] = useState('96');
  const [shoulderCm, setShoulderCm] = useState('39');
  const [sleeveCm, setSleeveCm] = useState('59');
  const [lengthCm, setLengthCm] = useState('145');
  const [heightCm, setHeightCm] = useState('167');

  const [activeZone, setActiveZone] = useState<MeasurementZoneKey>('bustCm');
  const [createdOrderCode, setCreatedOrderCode] = useState<string | null>(null);

  const selectedOption =
    activeOptions.find((o) => o.id === selectedOptionId) ?? activeOptions[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !selectedOption) return;

    const order = addOrder({
      customerName,
      customerPhone,
      customerCity,
      orderType: 'BESPOKE',
      garmentTitle: selectedOption.titleFa,
      collectionName: selectedOption.collectionName,
      fabricChoice,
      colorChoice,
      sizeLabel: 'دوخت شخصی',
      totalToman: selectedOption.basePriceToman,
      paidToman: Math.round(selectedOption.basePriceToman * 0.5),
      dueDateFa,
      atelierNote: atelierNote || 'ثبت از صفحه سایزتو بگیر وب‌سایت مزون.',
      measurement: {
        bustCm: Number(bustCm) || 90,
        waistCm: Number(waistCm) || 68,
        hipCm: Number(hipCm) || 96,
        shoulderCm: Number(shoulderCm) || 39,
        sleeveCm: Number(sleeveCm) || 59,
        lengthCm: Number(lengthCm) || 145,
        heightCm: Number(heightCm) || 167,
        fitNote: atelierNote || 'اندازه‌های ثبت‌شده توسط مشتری',
      },
    });

    setCreatedOrderCode(order.orderCode);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#F5DCE5] pb-7">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9D174D]">
          <Ruler className="h-4 w-4 text-[#D49A89]" />
          <span>سفارش دوخت شخصی و اندازه‌گیری دقیق</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-[#27131D] sm:text-3xl">
          سایزتو بگیر؛ دوخت انحصاری بر تن شما
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#7E5A6B]">
          مدل، پارچه و اندازه‌های دقیق بدن خود را به سانتی‌متر وارد کنید تا پرونده الگوی انحصاری شما
          مستقیماً در کارگاه دوخت مزون نفیسه نیک ثبت شود.
        </p>
      </div>

      {createdOrderCode ? (
        <div className="card-pearl mx-auto mt-10 max-w-xl rounded-3xl p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-[#27131D]">پرونده دوخت شخصی شما ثبت شد</h2>
          <p className="mt-2 text-sm text-[#7E5A6B]">
            کد پیگیری سفارش:{' '}
            <span className="font-bold text-[#9D174D] tabular-nums">{createdOrderCode}</span>
          </p>
          <p className="mt-2 text-xs leading-6 text-[#7E5A6B]">
            سفارش و پرونده سایز شما بلافاصله در بخش «فروش و سفارش‌ها» و «خط تولید کارگاه» پنل مدیریت
            ثبت شده است.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setCreatedOrderCode(null)}
              className="rounded-full border border-[#EBC9BE] bg-white px-5 py-2.5 text-sm font-medium text-[#9D174D] transition hover:bg-[#FFF5F8]"
            >
              ثبت سفارش جدید
            </button>
            <Link
              href="/production"
              prefetch
              className="rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-[#9D174D]/25"
            >
              مشاهده در خط تولید پنل مدیریت
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-8">
            {/* Step 1: Garment Model */}
            <div className="card-pearl rounded-3xl p-6">
              <h2 className="text-base font-bold text-[#27131D]">۱. انتخاب مدل دوخت شخصی</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeOptions.map((option) => {
                  const active = selectedOption?.id === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={`rounded-3xl border p-4 text-start transition ${
                        active
                          ? 'border-[#9D174D] bg-[#FFF5F8] ring-1 ring-[#9D174D]'
                          : 'border-[#F5DCE5] bg-white hover:border-[#FBCFE8]'
                      }`}
                    >
                      <div className="text-xs font-medium text-[#9D174D]">
                        {option.collectionName}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[#27131D]">{option.titleFa}</div>
                      <div className="mt-2.5 flex items-center justify-between text-xs">
                        <span className="font-bold text-[#9D174D] tabular-nums">
                          {formatToman(option.basePriceToman)}
                        </span>
                        <span className="text-[#7E5A6B] tabular-nums">
                          زمان دوخت: {toPersianDigits(option.leadTimeDays)} روز
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7E5A6B]">
                    انتخاب پارچه اختصاصی
                  </label>
                  <select
                    value={fabricChoice}
                    onChange={(e) => setFabricChoice(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-[#F5DCE5] bg-[#FFF9FB] px-3.5 text-sm text-[#27131D] outline-none focus:border-[#BE185D]"
                  >
                    {bespokeFabrics.map((fab) => (
                      <option key={fab} value={fab}>
                        {fab}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#7E5A6B]">
                    <span>رنگ پیشنهادی</span>
                    <span className="text-[#9D174D]">{colorChoice}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {COLOR_OPTIONS.map((clr) => {
                      const swatch = getFabricSwatch(clr);
                      const active = colorChoice === clr;
                      return (
                        <button
                          key={clr}
                          type="button"
                          title={clr}
                          aria-label={`انتخاب رنگ ${clr}`}
                          onClick={() => setColorChoice(clr)}
                          className={`h-8 w-8 rounded-full transition-transform ${
                            active
                              ? 'scale-110 ring-2 ring-[#9D174D] ring-offset-2 ring-offset-white'
                              : 'ring-1 ring-[#EBC9BE] hover:scale-105'
                          }`}
                          style={{ backgroundColor: swatch.hex }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Measurements */}
            <div className="card-pearl rounded-3xl p-6">
              <h2 className="text-base font-bold text-[#27131D]">
                ۲. وارد کردن اندازه‌های دقیق بدن (سانتی‌متر)
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {(
                  [
                    { label: 'دور سینه', val: bustCm, set: setBustCm, zone: 'bustCm' },
                    { label: 'دور کمر', val: waistCm, set: setWaistCm, zone: 'waistCm' },
                    { label: 'دور باسن', val: hipCm, set: setHipCm, zone: 'hipCm' },
                    { label: 'عرض سرشانه', val: shoulderCm, set: setShoulderCm, zone: 'shoulderCm' },
                    { label: 'قد آستین', val: sleeveCm, set: setSleeveCm, zone: 'sleeveCm' },
                    { label: 'قد لباس', val: lengthCm, set: setLengthCm, zone: 'lengthCm' },
                    { label: 'قد کل', val: heightCm, set: setHeightCm, zone: undefined },
                  ] as const
                ).map((field) => (
                  <div key={field.label}>
                    <label className="mb-1.5 block text-[11px] font-medium text-[#7E5A6B]">
                      {field.label} (سم)
                    </label>
                    <input
                      type="number"
                      required
                      value={field.val}
                      onFocus={() => field.zone && setActiveZone(field.zone)}
                      onChange={(e) => field.set(e.target.value)}
                      className="h-11 w-full rounded-2xl border border-[#F5DCE5] bg-[#FFF9FB] px-3.5 text-sm font-bold text-[#27131D] outline-none transition focus:border-[#BE185D] focus:bg-white tabular-nums"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Client Details */}
            <div className="card-pearl rounded-3xl p-6">
              <h2 className="text-base font-bold text-[#27131D]">۳. مشخصات سفارش‌دهنده</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7E5A6B]">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثلاً: سارا فرهادی"
                    className="h-11 w-full rounded-2xl border border-[#F5DCE5] bg-[#FFF9FB] px-4 text-sm text-[#27131D] outline-none focus:border-[#BE185D] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7E5A6B]">
                    شماره تماس
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    className="h-11 w-full rounded-2xl border border-[#F5DCE5] bg-[#FFF9FB] px-4 text-sm text-[#27131D] outline-none focus:border-[#BE185D] focus:bg-white tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7E5A6B]">شهر</label>
                  <input
                    type="text"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-[#F5DCE5] bg-[#FFF9FB] px-4 text-sm text-[#27131D] outline-none focus:border-[#BE185D] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7E5A6B]">
                    تاریخ پیشنهادی تحویل
                  </label>
                  <input
                    type="text"
                    value={dueDateFa}
                    onChange={(e) => setDueDateFa(e.target.value)}
                    className="h-11 w-full rounded-2xl border border-[#F5DCE5] bg-[#FFF9FB] px-4 text-sm text-[#27131D] outline-none focus:border-[#BE185D] focus:bg-white tabular-nums"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-[#7E5A6B]">
                  توضیحات دوخت یا سلیقه شخصی (اختیاری)
                </label>
                <textarea
                  rows={3}
                  value={atelierNote}
                  onChange={(e) => setAtelierNote(e.target.value)}
                  placeholder="مثلاً: تمایل به اپل ظریف در شانه، قد آستین کمی آزادتر یا جزئیات گلدوزی..."
                  className="w-full rounded-2xl border border-[#F5DCE5] bg-[#FFF9FB] p-4 text-sm text-[#27131D] outline-none focus:border-[#BE185D] focus:bg-white"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5DCE5] pt-5">
                <div>
                  <div className="text-xs text-[#7E5A6B]">برآورد کل دوخت شخصی</div>
                  <div className="mt-0.5 text-lg font-bold text-[#27131D] tabular-nums">
                    {selectedOption ? formatToman(selectedOption.basePriceToman) : '—'}
                  </div>
                  <div className="text-[11px] font-medium text-[#9D174D] tabular-nums">
                    بیعانه شروع دوخت (۵۰٪):{' '}
                    {selectedOption
                      ? formatToman(Math.round(selectedOption.basePriceToman * 0.5))
                      : '—'}
                  </div>
                </div>

                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(157,23,77,0.45)] transition hover:brightness-105"
                >
                  ثبت نهایی سفارش دوخت شخصی
                </button>
              </div>
            </div>
          </form>

          {/* Interactive Sizing Guide Column */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <MeasurementDiagram
                activeZone={activeZone}
                onSelectZone={setActiveZone}
                values={{
                  shoulderCm: Number(shoulderCm) || 39,
                  bustCm: Number(bustCm) || 90,
                  waistCm: Number(waistCm) || 68,
                  hipCm: Number(hipCm) || 96,
                  sleeveCm: Number(sleeveCm) || 59,
                  lengthCm: Number(lengthCm) || 145,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
