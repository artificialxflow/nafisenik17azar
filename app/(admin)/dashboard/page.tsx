'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpLeft,
  CalendarClock,
  Download,
  Factory,
  Plus,
  ShoppingBag,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_TYPE_LABELS,
  PRODUCTION_STAGE_LABELS,
  PRODUCTION_STAGE_PROGRESS,
  PRODUCTION_STAGE_SEQUENCE,
  formatShortMillion,
  formatToman,
  toPersianDigits,
  type OrderType,
} from '@/src/types/maison';
import { AtelierSalesChart } from '@/components/AtelierSalesChart';

export default function DashboardPage() {
  const {
    orders,
    customers,
    appointments,
    transactions,
    materials,
    settings,
    addOrder,
    notify,
    getCustomerById,
  } = useMaison();

  const [showOrderModal, setShowOrderModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [orderType, setOrderType] = useState<OrderType>('BESPOKE');
  const [garmentTitle, setGarmentTitle] = useState('');
  const [fabricChoice, setFabricChoice] = useState('ساتن ابریشم مایع');
  const [colorChoice, setColorChoice] = useState('رزگلد شامپاینی');
  const [totalToman, setTotalToman] = useState('42000000');
  const [paidToman, setPaidToman] = useState('21000000');
  const [dueDateFa, setDueDateFa] = useState('۱۴۰۴/۰۹/۲۰');

  const stats = useMemo(() => {
    const totalSalesToman = orders.reduce((s, o) => s + o.totalToman, 0);
    const totalIncome = transactions
      .filter((t) => t.type === 'INCOME')
      .reduce((s, t) => s + t.amountToman, 0);
    const totalExpense = transactions
      .filter((t) => t.type === 'EXPENSE')
      .reduce((s, t) => s + t.amountToman, 0);
    const netProfit = totalIncome - totalExpense;
    const inProduction = orders.filter((o) => o.stage !== 'DELIVERED').length;
    const lowStockItems = materials.filter((m) => m.quantity <= m.minThreshold);
    const outstandingReceivables = orders.reduce(
      (s, o) => s + Math.max(0, o.totalToman - o.paidToman),
      0
    );
    return {
      totalSalesToman,
      totalIncome,
      totalExpense,
      netProfit,
      inProduction,
      lowStockItems,
      outstandingReceivables,
    };
  }, [orders, transactions, materials]);

  const handleExportReport = () => {
    const headers = ['کد سفارش', 'مشتری', 'عنوان لباس', 'مرحله تولید', 'مبلغ کل (تومان)', 'دریافتی (تومان)', 'تاریخ تحویل'];
    const rows = orders.map((o) => {
      const cust = getCustomerById(o.customerId);
      return [
        o.orderCode,
        cust?.fullName ?? 'نامشخص',
        o.garmentTitle,
        PRODUCTION_STAGE_LABELS[o.stage],
        String(o.totalToman),
        String(o.paidToman),
        o.dueDateFa,
      ].join(',');
    });
    const content = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gozaresh-foroush-nafisenik.csv';
    a.click();
    URL.revokeObjectURL(url);
    notify('فایل گزارش جدولی فروش و سفارش‌ها آماده و دانلود شد.');
  };

  const handleQuickCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !garmentTitle.trim()) return;
    addOrder({
      customerName,
      customerPhone: customerPhone || '۰۹۱۲۰۰۰۰۰۰۰',
      customerCity,
      orderType,
      garmentTitle,
      collectionName: orderType === 'BESPOKE' ? 'دوخت شخصی مزون' : 'کالکشن آماده',
      fabricChoice,
      colorChoice,
      sizeLabel: orderType === 'BESPOKE' ? 'دوخت شخصی' : 'سایز ۳۸',
      totalToman: Number(totalToman) || 35000000,
      paidToman: Number(paidToman) || 0,
      assigneeName: settings.tailorStaff[0] || 'سحر مرادی',
      dueDateFa,
    });
    setShowOrderModal(false);
    setCustomerName('');
    setCustomerPhone('');
    setGarmentTitle('');
  };

  const activeProductionOrders = orders.filter((o) => o.stage !== 'DELIVERED').slice(0, 5);
  const upcomingAppointments = appointments.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header Strip */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#27131D]">داشبورد مدیریت مزون</h1>
          <p className="mt-1 text-xs text-[#7E5A6B]">
            {settings.activeStudioLabel} · نمای یکپارچه فروش، تولید، حسابداری و نوبت‌های پرو
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportReport}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#F5DCE5] bg-white px-4 text-xs font-medium text-[#27131D] transition hover:border-[#EBC9BE] hover:bg-[#FFF5F8]"
          >
            <Download className="h-4 w-4 text-[#9D174D]" />
            <span>خروجی گزارش جدولی</span>
          </button>

          <button
            type="button"
            onClick={() => setShowOrderModal(true)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-4 text-xs font-bold text-white shadow-md shadow-[#9D174D]/25 transition hover:brightness-105"
          >
            <Plus className="h-4 w-4" />
            <span>ثبت فاکتور و سفارش جدید</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Pearl Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card-pearl card-pearl-hover rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#9D174D]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <Link
              href="/orders"
              prefetch
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9D174D] hover:text-[#9D174D]"
            >
              <span>جزئیات فروش</span>
              <ArrowUpLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 text-xs text-[#7E5A6B]">جمع فروش ثبت‌شده</div>
          <div className="mt-1 text-xl font-bold text-[#27131D] tabular-nums">
            {formatShortMillion(stats.totalSalesToman)}
          </div>
          <div className="mt-2 text-[11px] text-[#7E5A6B] tabular-nums">
            مطالبات باقی‌مانده: {formatShortMillion(stats.outstandingReceivables)}
          </div>
        </div>

        <div className="card-pearl card-pearl-hover rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
              <Wallet className="h-5 w-5" />
            </div>
            <Link
              href="/accounting"
              prefetch
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#059669] hover:text-[#9D174D]"
            >
              <span>دفتر حسابداری</span>
              <ArrowUpLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 text-xs text-[#7E5A6B]">تراز و سود خالص مالی</div>
          <div className="mt-1 text-xl font-bold text-[#27131D] tabular-nums">
            {formatShortMillion(stats.netProfit)}
          </div>
          <div className="mt-2 text-[11px] text-[#7E5A6B] tabular-nums">
            دریافتی: {formatShortMillion(stats.totalIncome)} · هزینه:{' '}
            {formatShortMillion(stats.totalExpense)}
          </div>
        </div>

        <div className="card-pearl card-pearl-hover rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
              <Factory className="h-5 w-5" />
            </div>
            <Link
              href="/production"
              prefetch
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B45309] hover:text-[#9D174D]"
            >
              <span>خط تولید</span>
              <ArrowUpLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 text-xs text-[#7E5A6B]">سفارش‌های فعال کارگاه</div>
          <div className="mt-1 text-xl font-bold text-[#27131D] tabular-nums">
            {toPersianDigits(stats.inProduction)} سفارش
          </div>
          <div className="mt-2 text-[11px] text-[#7E5A6B] tabular-nums">
            از مجموع {toPersianDigits(orders.length)} سفارش ثبت‌شده
          </div>
        </div>

        <div className="card-pearl card-pearl-hover rounded-3xl p-5">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#7E22CE]">
              <Users className="h-5 w-5" />
            </div>
            <Link
              href="/customers"
              prefetch
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7E22CE] hover:text-[#9D174D]"
            >
              <span>باشگاه مشتریان</span>
              <ArrowUpLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-4 text-xs text-[#7E5A6B]">مشتریان و پرونده‌های سایز</div>
          <div className="mt-1 text-xl font-bold text-[#27131D] tabular-nums">
            {toPersianDigits(customers.length)} مشتری
          </div>
          <div className="mt-2 text-[11px] text-[#7E5A6B] tabular-nums">
            نوبت‌های پرو پیش‌رو: {toPersianDigits(appointments.length)} مورد
          </div>
        </div>
      </div>

      {/* Low Stock Alert Banner if needed */}
      {stats.lowStockItems.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FBCFE8] bg-[#FFF5F8] px-5 py-3.5">
          <div className="flex items-center gap-3 text-xs text-[#9F1239]">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              هشدار موجودی انبار پارچه و متریال:{' '}
              <strong>
                {stats.lowStockItems.map((m) => `${m.name} (${toPersianDigits(m.quantity)} ${m.unit})`).join(' · ')}
              </strong>
            </span>
          </div>
          <Link
            href="/purchases"
            prefetch
            className="rounded-xl bg-[#9F1239] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#881337]"
          >
            ثبت خرید و شارژ انبار
          </Link>
        </div>
      )}

      {/* Main Analytics + Production Pipeline Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <AtelierSalesChart />
        </div>

        <div className="card-pearl flex flex-col rounded-2xl p-6 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#27131D]">وضعیت خط تولید کارگاه</h3>
              <p className="mt-0.5 text-xs text-[#7E5A6B]">پیشرفت لحظه‌ای سفارش‌های در حال دوخت</p>
            </div>
            <Link
              href="/production"
              prefetch
              className="text-xs font-medium text-[#9D174D] hover:text-[#9D174D]"
            >
              مدیریت کامل ←
            </Link>
          </div>

          <div className="flex-1 space-y-3.5">
            {activeProductionOrders.map((order) => {
              const customer = getCustomerById(order.customerId);
              const pct = PRODUCTION_STAGE_PROGRESS[order.stage];
              return (
                <div
                  key={order.id}
                  className="rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#27131D]">{order.garmentTitle}</span>
                    <span className="font-medium text-[#9D174D]">
                      {PRODUCTION_STAGE_LABELS[order.stage]}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-[#7E5A6B]">
                    <span>
                      {customer?.fullName ?? 'مشتری'} · {order.assigneeName}
                    </span>
                    <span className="tabular-nums">تحویل: {order.dueDateFa}</span>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#FCE7F3]">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#F43F5E] via-[#BE185D] to-[#9D174D]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Upcoming Fittings + Quick Controls */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-pearl rounded-3xl p-6 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-[#9D174D]" />
              <h3 className="text-base font-bold text-[#27131D]">برنامه نوبت‌های پرو و مشاوره</h3>
            </div>
            <Link
              href="/fittings"
              prefetch
              className="text-xs font-medium text-[#9D174D] hover:text-[#9D174D]"
            >
              مشاهده همه نوبت‌ها ←
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead>
                <tr className="border-b border-[#F5DCE5] text-[#7E5A6B]">
                  <th className="pb-3 text-start font-medium">کد نوبت</th>
                  <th className="pb-3 text-start font-medium">مشتری</th>
                  <th className="pb-3 text-start font-medium">نوع جلسه</th>
                  <th className="pb-3 text-start font-medium">زمان</th>
                  <th className="pb-3 text-start font-medium">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8E7EE]">
                {upcomingAppointments.map((apt) => {
                  const customer = getCustomerById(apt.customerId);
                  return (
                    <tr key={apt.id}>
                      <td className="py-3 font-bold text-[#27131D] tabular-nums">
                        {apt.bookingCode}
                      </td>
                      <td className="py-3">
                        <div className="font-medium text-[#27131D]">{customer?.fullName}</div>
                        <div className="text-[11px] text-[#7E5A6B]">{apt.purpose}</div>
                      </td>
                      <td className="py-3 text-[#7E5A6B]">{APPOINTMENT_TYPE_LABELS[apt.type]}</td>
                      <td className="py-3 font-medium text-[#27131D] tabular-nums">
                        {apt.dateFa} · {apt.timeSlot}
                      </td>
                      <td className="py-3 font-medium text-[#9D174D]">
                        {APPOINTMENT_STATUS_LABELS[apt.status]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-pearl rounded-3xl p-6 lg:col-span-4">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#9D174D]" />
            <h3 className="text-base font-bold text-[#27131D]">خلاصه مراحل تولید</h3>
          </div>
          <div className="space-y-2.5 text-xs">
            {PRODUCTION_STAGE_SEQUENCE.slice(0, 7).map((stage) => {
              const count = orders.filter((o) => o.stage === stage).length;
              return (
                <div
                  key={stage}
                  className="flex items-center justify-between rounded-xl bg-[#FFF5F8] px-3.5 py-2.5"
                >
                  <span className="text-[#5F4050]">{PRODUCTION_STAGE_LABELS[stage]}</span>
                  <span className="font-bold text-[#27131D] tabular-nums">
                    {toPersianDigits(count)} مورد
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Create Order Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#27131D]/30 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-lg rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#F5DCE5] pb-3">
              <h3 className="text-base font-bold text-[#27131D]">ثبت فاکتور و سفارش جدید</h3>
              <button
                type="button"
                onClick={() => setShowOrderModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7E5A6B] hover:bg-[#FCE7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleQuickCreateOrder} className="space-y-3.5 text-sm">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">نام مشتری</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">شماره تماس</label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="۰۹۱۲..."
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">عنوان لباس</label>
                  <input
                    type="text"
                    required
                    value={garmentTitle}
                    onChange={(e) => setGarmentTitle(e.target.value)}
                    placeholder="مثلاً: پیراهن شب ابریشمی"
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">نوع سفارش</label>
                  <select
                    value={orderType}
                    onChange={(e) => setOrderType(e.target.value as OrderType)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  >
                    <option value="BESPOKE">دوخت شخصی</option>
                    <option value="READY_TO_WEAR">کالکشن آماده</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">پارچه</label>
                  <input
                    type="text"
                    value={fabricChoice}
                    onChange={(e) => setFabricChoice(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">رنگ</label>
                  <input
                    type="text"
                    value={colorChoice}
                    onChange={(e) => setColorChoice(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">شهر</label>
                  <input
                    type="text"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">مبلغ کل (تومان)</label>
                  <input
                    type="number"
                    required
                    value={totalToman}
                    onChange={(e) => setTotalToman(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">بیعانه دریافتی (تومان)</label>
                  <input
                    type="number"
                    value={paidToman}
                    onChange={(e) => setPaidToman(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">تاریخ تحویل</label>
                  <input
                    type="text"
                    value={dueDateFa}
                    onChange={(e) => setDueDateFa(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowOrderModal(false)}
                  className="rounded-xl border border-[#F5DCE5] px-4 py-2 text-xs font-medium text-[#7E5A6B]"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#9D174D] px-5 py-2 text-xs font-bold text-white"
                >
                  ثبت سفارش ({formatToman(Number(totalToman) || 0)})
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
