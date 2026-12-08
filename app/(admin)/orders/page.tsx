'use client';

import React, { useMemo, useState } from 'react';
import { CreditCard, Eye, Plus, Ruler, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  PRODUCTION_STAGE_LABELS,
  PRODUCTION_STAGE_SEQUENCE,
  formatToman,
  toPersianDigits,
  type BespokeOrder,
  type OrderType,
  type ProductionStage,
} from '@/src/types/maison';

export default function OrdersPage() {
  const {
    orders,
    adminSearch,
    settings,
    addOrder,
    updateOrderStage,
    recordOrderPayment,
    getCustomerById,
    getLatestMeasurement,
  } = useMaison();

  const [stageFilter, setStageFilter] = useState<'ALL' | ProductionStage>('ALL');
  const [selectedOrder, setSelectedOrder] = useState<BespokeOrder | null>(null);
  const [paymentOrder, setPaymentOrder] = useState<BespokeOrder | null>(null);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('کارت‌خوان مزون');
  const [payNote, setPayNote] = useState('');

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [orderType, setOrderType] = useState<OrderType>('BESPOKE');
  const [garmentTitle, setGarmentTitle] = useState('');
  const [fabricChoice, setFabricChoice] = useState('کرپ پشمی اعلا');
  const [colorChoice, setColorChoice] = useState('عاجی استخوانی');
  const [totalToman, setTotalToman] = useState('38000000');
  const [paidToman, setPaidToman] = useState('19000000');
  const [dueDateFa, setDueDateFa] = useState('۱۴۰۴/۰۹/۲۲');

  const filteredOrders = useMemo(() => {
    const q = adminSearch.trim();
    return orders.filter((order) => {
      const matchStage = stageFilter === 'ALL' || order.stage === stageFilter;
      const customer = getCustomerById(order.customerId);
      const matchQuery =
        !q ||
        order.orderCode.includes(q) ||
        order.garmentTitle.includes(q) ||
        (customer?.fullName.includes(q) ?? false);
      return matchStage && matchQuery;
    });
  }, [orders, stageFilter, adminSearch, getCustomerById]);

  const totals = useMemo(() => {
    const totalValue = orders.reduce((s, o) => s + o.totalToman, 0);
    const totalPaid = orders.reduce((s, o) => s + o.paidToman, 0);
    const remaining = Math.max(0, totalValue - totalPaid);
    return { totalValue, totalPaid, remaining };
  }, [orders]);

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentOrder) return;
    const val = Number(payAmount);
    if (val <= 0) return;
    recordOrderPayment(paymentOrder.id, val, payMethod, payNote);
    setPaymentOrder(null);
    setPayAmount('');
    setPayNote('');
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !garmentTitle.trim()) return;
    addOrder({
      customerName,
      customerPhone: customerPhone || '۰۹۱۲۰۰۰۰۰۰۰',
      customerCity,
      orderType,
      garmentTitle,
      collectionName: orderType === 'BESPOKE' ? 'سفارش دوخت شخصی' : 'فروش کالکشن آماده',
      fabricChoice,
      colorChoice,
      sizeLabel: orderType === 'BESPOKE' ? 'دوخت شخصی' : 'سایز ۳۸',
      totalToman: Number(totalToman) || 30000000,
      paidToman: Number(paidToman) || 0,
      assigneeName: settings.tailorStaff[0] || 'سحر مرادی',
      dueDateFa,
    });
    setShowCreateModal(false);
    setCustomerName('');
    setCustomerPhone('');
    setGarmentTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#27131D]">فروش و سفارش‌ها</h1>
          <p className="mt-1 text-xs text-[#7E5A6B]">
            مدیریت فاکتورهای فروش، ثبت بیعانه و تسویه حساب خودکار متصل به دفتر حسابداری
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-4 text-xs font-bold text-white shadow-md shadow-[#9D174D]/25 transition hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          <span>ثبت سفارش فروش جدید</span>
        </button>
      </div>

      {/* Financial Summary Bar */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card-pearl rounded-3xl p-4">
          <div className="text-xs text-[#7E5A6B]">مجموع کل فروش ثبت‌شده</div>
          <div className="mt-1.5 text-lg font-bold text-[#27131D] tabular-nums">
            {formatToman(totals.totalValue)}
          </div>
        </div>
        <div className="card-pearl rounded-3xl p-4">
          <div className="text-xs text-[#7E5A6B]">مجموع بیعانه و دریافتی‌ها</div>
          <div className="mt-1.5 text-lg font-bold text-[#059669] tabular-nums">
            {formatToman(totals.totalPaid)}
          </div>
        </div>
        <div className="card-pearl rounded-3xl p-4">
          <div className="text-xs text-[#7E5A6B]">مانده مطالبات از مشتریان</div>
          <div className="mt-1.5 text-lg font-bold text-[#9D174D] tabular-nums">
            {formatToman(totals.remaining)}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setStageFilter('ALL')}
          className={`rounded-full px-3.5 py-2 text-xs font-medium transition ${
            stageFilter === 'ALL'
              ? 'bg-[#9D174D] text-white'
              : 'border border-[#F5DCE5] bg-white text-[#7E5A6B] hover:border-[#EBC9BE]'
          }`}
        >
          همه سفارش‌ها ({toPersianDigits(orders.length)})
        </button>
        {PRODUCTION_STAGE_SEQUENCE.map((st) => {
          const count = orders.filter((o) => o.stage === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStageFilter(st)}
              className={`rounded-full px-3 py-2 text-xs font-medium transition ${
                stageFilter === st
                  ? 'bg-[#9D174D] text-white'
                  : 'border border-[#F5DCE5] bg-white text-[#7E5A6B] hover:border-[#EBC9BE]'
              }`}
            >
              {PRODUCTION_STAGE_LABELS[st]} ({toPersianDigits(count)})
            </button>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="card-pearl overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-[#F5DCE5] bg-[#FFF5F8] text-[#7E5A6B]">
              <tr>
                <th className="px-4 py-3.5 text-start font-medium">کد سفارش</th>
                <th className="px-4 py-3.5 text-start font-medium">مشتری و لباس</th>
                <th className="px-4 py-3.5 text-start font-medium">مرحله تولید</th>
                <th className="px-4 py-3.5 text-start font-medium">مبلغ کل</th>
                <th className="px-4 py-3.5 text-start font-medium">دریافتی / مانده</th>
                <th className="px-4 py-3.5 text-start font-medium">تحویل</th>
                <th className="px-4 py-3.5 text-start font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8E7EE]">
              {filteredOrders.map((order) => {
                const customer = getCustomerById(order.customerId);
                const remaining = Math.max(0, order.totalToman - order.paidToman);

                return (
                  <tr key={order.id} className="transition hover:bg-[#FFF9FB]">
                    <td className="px-4 py-3.5 font-bold text-[#27131D] tabular-nums whitespace-nowrap">
                      {order.orderCode}
                      <div className="mt-0.5 text-[11px] font-normal text-[#7E5A6B]">
                        {order.orderType === 'BESPOKE' ? 'دوخت شخصی' : 'آماده'}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-[#27131D]">{order.garmentTitle}</div>
                      <div className="mt-0.5 text-[11px] text-[#7E5A6B]">
                        {customer?.fullName ?? 'مشتری'} · {order.fabricChoice} ({order.colorChoice})
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={order.stage}
                        onChange={(e) =>
                          updateOrderStage(order.id, e.target.value as ProductionStage)
                        }
                        className="rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-2.5 py-1.5 text-xs font-medium text-[#27131D] outline-none focus:border-[#BE185D]"
                      >
                        {PRODUCTION_STAGE_SEQUENCE.map((st) => (
                          <option key={st} value={st}>
                            {PRODUCTION_STAGE_LABELS[st]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#27131D] tabular-nums whitespace-nowrap">
                      {formatToman(order.totalToman)}
                    </td>
                    <td className="px-4 py-3.5 tabular-nums whitespace-nowrap">
                      <div className="font-medium text-[#059669]">
                        دریافتی: {formatToman(order.paidToman)}
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          remaining > 0 ? 'font-bold text-[#9D174D]' : 'text-[#7E5A6B]'
                        }`}
                      >
                        {remaining > 0 ? `مانده: ${formatToman(remaining)}` : 'تسویه کامل'}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#5F4050] tabular-nums whitespace-nowrap">
                      {order.dueDateFa}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#F5DCE5] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#27131D] hover:border-[#EBC9BE]"
                        >
                          <Eye className="h-3.5 w-3.5 text-[#9D174D]" />
                          <span>جزئیات</span>
                        </button>

                        {remaining > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentOrder(order);
                              setPayAmount(String(remaining));
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#9D174D] px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-[#BE185D]"
                          >
                            <CreditCard className="h-3.5 w-3.5" />
                            <span>ثبت پرداخت</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail & Measurement Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#27131D]/30 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-xl rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#F5DCE5] pb-3">
              <div>
                <h3 className="text-base font-bold text-[#27131D]">
                  پرونده سفارش {selectedOrder.orderCode}
                </h3>
                <p className="text-xs text-[#7E5A6B]">{selectedOrder.garmentTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7E5A6B] hover:bg-[#FCE7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {(() => {
              const customer = getCustomerById(selectedOrder.customerId);
              const meas = getLatestMeasurement(selectedOrder.customerId);
              return (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#FFF5F8] p-4">
                    <div>
                      <span className="text-[#7E5A6B]">مشتری:</span>{' '}
                      <strong className="text-[#27131D]">{customer?.fullName}</strong>
                    </div>
                    <div className="tabular-nums">
                      <span className="text-[#7E5A6B]">تماس:</span>{' '}
                      <strong className="text-[#27131D]">{customer?.phone}</strong>
                    </div>
                    <div>
                      <span className="text-[#7E5A6B]">پارچه و رنگ:</span>{' '}
                      <strong className="text-[#27131D]">
                        {selectedOrder.fabricChoice} · {selectedOrder.colorChoice}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#7E5A6B]">مسئول دوخت:</span>{' '}
                      <strong className="text-[#27131D]">{selectedOrder.assigneeName}</strong>
                    </div>
                  </div>

                  {meas && (
                    <div className="rounded-2xl border border-[#F5DCE5] p-4">
                      <div className="mb-2.5 flex items-center gap-1.5 font-bold text-[#9D174D]">
                        <Ruler className="h-4 w-4" />
                        <span>اندازه‌های ثبت‌شده بدن (سانتی‌متر)</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center tabular-nums">
                        {[
                          { k: 'سینه', v: meas.bustCm },
                          { k: 'کمر', v: meas.waistCm },
                          { k: 'باسن', v: meas.hipCm },
                          { k: 'سرشانه', v: meas.shoulderCm },
                          { k: 'آستین', v: meas.sleeveCm },
                          { k: 'قد لباس', v: meas.lengthCm },
                          { k: 'قد کل', v: meas.heightCm },
                        ].map((m) => (
                          <div key={m.k} className="rounded-xl bg-[#FFF5F8] p-2">
                            <div className="text-[11px] text-[#7E5A6B]">{m.k}</div>
                            <div className="mt-0.5 font-bold text-[#27131D]">
                              {toPersianDigits(m.v)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedOrder.atelierNote && (
                    <div className="rounded-2xl bg-[#FFF5F8] p-3.5 text-[#5F4050]">
                      <span className="font-bold text-[#27131D]">یادداشت کارگاه: </span>
                      {selectedOrder.atelierNote}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Record Payment Modal */}
      {paymentOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#27131D]/30 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-md rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#F5DCE5] pb-3">
              <h3 className="text-base font-bold text-[#27131D]">
                ثبت دریافت وجه برای سفارش {paymentOrder.orderCode}
              </h3>
              <button
                type="button"
                onClick={() => setPaymentOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7E5A6B] hover:bg-[#FCE7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-4 text-sm">
              <div className="rounded-xl bg-[#FFF5F8] p-3 text-xs text-[#7E5A6B] tabular-nums">
                مانده قابل دریافت:{' '}
                <strong className="text-[#9D174D]">
                  {formatToman(Math.max(0, paymentOrder.totalToman - paymentOrder.paidToman))}
                </strong>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#7E5A6B]">مبلغ پرداختی (تومان)</label>
                <input
                  type="number"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#7E5A6B]">روش پرداخت</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                >
                  <option value="کارت‌خوان مزون">کارت‌خوان مزون</option>
                  <option value="انتقال شبا">انتقال شبا</option>
                  <option value="کارت به کارت">کارت به کارت</option>
                  <option value="نقدی">نقدی</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#7E5A6B]">توضیح سند (اختیاری)</label>
                <input
                  type="text"
                  value={payNote}
                  onChange={(e) => setPayNote(e.target.value)}
                  placeholder="مثلاً: تسویه نهایی هنگام تحویل"
                  className="h-11 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] py-3 text-xs font-bold text-white"
              >
                ثبت پرداخت و درج خودکار در حسابداری
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Create Order Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#27131D]/30 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-lg rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#F5DCE5] pb-3">
              <h3 className="text-base font-bold text-[#27131D]">ثبت سفارش فروش جدید</h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7E5A6B] hover:bg-[#FCE7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-3.5 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="نام مشتری"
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
                <input
                  type="text"
                  required
                  value={garmentTitle}
                  onChange={(e) => setGarmentTitle(e.target.value)}
                  placeholder="عنوان لباس"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value as OrderType)}
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                >
                  <option value="BESPOKE">دوخت شخصی</option>
                  <option value="READY_TO_WEAR">کالکشن آماده</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  value={fabricChoice}
                  onChange={(e) => setFabricChoice(e.target.value)}
                  placeholder="پارچه"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
                <input
                  type="text"
                  value={colorChoice}
                  onChange={(e) => setColorChoice(e.target.value)}
                  placeholder="رنگ"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  placeholder="شهر"
                  className="h-10 rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-[11px] text-[#7E5A6B]">مبلغ کل (تومان)</label>
                  <input
                    type="number"
                    value={totalToman}
                    onChange={(e) => setTotalToman(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#7E5A6B]">بیعانه (تومان)</label>
                  <input
                    type="number"
                    value={paidToman}
                    onChange={(e) => setPaidToman(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#7E5A6B]">تاریخ تحویل</label>
                  <input
                    type="text"
                    value={dueDateFa}
                    onChange={(e) => setDueDateFa(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#9D174D] py-3 text-xs font-bold text-white"
              >
                ثبت سفارش و ارسال به کارگاه
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
