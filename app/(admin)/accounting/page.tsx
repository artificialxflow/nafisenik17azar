'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  TRANSACTION_CATEGORY_LABELS,
  formatToman,
  toPersianDigits,
  type TransactionCategory,
  type TransactionType,
} from '@/src/types/maison';

export default function AccountingPage() {
  const { transactions, orders, adminSearch, addTransaction, deleteTransaction } = useMaison();

  const [typeFilter, setTypeFilter] = useState<'ALL' | TransactionType>('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  const [type, setType] = useState<TransactionType>('INCOME');
  const [category, setCategory] = useState<TransactionCategory>('SALES_DEPOSIT');
  const [title, setTitle] = useState('');
  const [amountToman, setAmountToman] = useState('');
  const [dateFa, setDateFa] = useState('۱۴۰۴/۰۹/۰۲');
  const [paymentMethod, setPaymentMethod] = useState('انتقال شبا');
  const [relatedRefCode, setRelatedRefCode] = useState('');
  const [note, setNote] = useState('');

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'INCOME')
      .reduce((s, t) => s + t.amountToman, 0);
    const totalExpense = transactions
      .filter((t) => t.type === 'EXPENSE')
      .reduce((s, t) => s + t.amountToman, 0);
    const netBalance = totalIncome - totalExpense;
    const receivables = orders.reduce(
      (s, o) => s + Math.max(0, o.totalToman - o.paidToman),
      0
    );

    const byCategory = (Object.keys(TRANSACTION_CATEGORY_LABELS) as TransactionCategory[]).map(
      (cat) => ({
        cat,
        label: TRANSACTION_CATEGORY_LABELS[cat],
        total: transactions
          .filter((t) => t.category === cat)
          .reduce((s, t) => s + t.amountToman, 0),
      })
    );

    return { totalIncome, totalExpense, netBalance, receivables, byCategory };
  }, [transactions, orders]);

  const filtered = useMemo(() => {
    const q = adminSearch.trim();
    return transactions.filter((t) => {
      const matchType = typeFilter === 'ALL' || t.type === typeFilter;
      const matchQ =
        !q ||
        t.voucherCode.includes(q) ||
        t.title.includes(q) ||
        (t.relatedRefCode?.includes(q) ?? false);
      return matchType && matchQ;
    });
  }, [transactions, typeFilter, adminSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !Number(amountToman)) return;
    addTransaction({
      type,
      category,
      title,
      amountToman: Number(amountToman),
      dateFa,
      paymentMethod,
      relatedRefCode: relatedRefCode || undefined,
      note: note || undefined,
    });
    setShowAddModal(false);
    setTitle('');
    setAmountToman('');
    setRelatedRefCode('');
    setNote('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#27131D]">حسابداری و امور مالی</h1>
          <p className="mt-1 text-xs text-[#7E5A6B]">
            دفتر کل دریافتی‌ها، پرداختی‌ها، دستمزد کارگاه، سود خالص و پیگیری مطالبات مشتریان (به
            تومان)
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-4 text-xs font-bold text-white shadow-md shadow-[#9D174D]/25 transition hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          <span>ثبت سند مالی جدید</span>
        </button>
      </div>

      {/* 4 Financial KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="card-pearl rounded-3xl p-5">
          <div className="flex items-center justify-between text-xs text-[#7E5A6B]">
            <span>مجموع دریافتی‌ها</span>
            <ArrowDownLeft className="h-4 w-4 text-[#059669]" />
          </div>
          <div className="mt-2 text-lg font-bold text-[#059669] tabular-nums">
            {formatToman(summary.totalIncome)}
          </div>
        </div>

        <div className="card-pearl rounded-3xl p-5">
          <div className="flex items-center justify-between text-xs text-[#7E5A6B]">
            <span>مجموع پرداختی و هزینه‌ها</span>
            <ArrowUpRight className="h-4 w-4 text-[#E11D48]" />
          </div>
          <div className="mt-2 text-lg font-bold text-[#E11D48] tabular-nums">
            {formatToman(summary.totalExpense)}
          </div>
        </div>

        <div className="card-pearl rounded-3xl p-5">
          <div className="flex items-center justify-between text-xs text-[#7E5A6B]">
            <span>تراز و سود خالص</span>
            <Wallet className="h-4 w-4 text-[#9D174D]" />
          </div>
          <div className="mt-2 text-lg font-bold text-[#27131D] tabular-nums">
            {formatToman(summary.netBalance)}
          </div>
        </div>

        <div className="card-pearl rounded-3xl p-5">
          <div className="text-xs text-[#7E5A6B]">مانده مطالبات از سفارش‌ها</div>
          <div className="mt-2 text-lg font-bold text-[#9D174D] tabular-nums">
            {formatToman(summary.receivables)}
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="card-pearl rounded-3xl p-5">
        <h2 className="mb-3 text-sm font-bold text-[#27131D]">تفکیک گردش مالی بر اساس سرفصل</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {summary.byCategory.map((item) => (
            <div key={item.cat} className="rounded-xl bg-[#FFF5F8] p-3">
              <div className="text-[11px] text-[#7E5A6B]">{item.label}</div>
              <div className="mt-1 text-xs font-bold text-[#27131D] tabular-nums">
                {formatToman(item.total)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: 'ALL', label: `همه اسناد (${toPersianDigits(transactions.length)})` },
            {
              key: 'INCOME',
              label: `دریافتی‌ها (${toPersianDigits(
                transactions.filter((t) => t.type === 'INCOME').length
              )})`,
            },
            {
              key: 'EXPENSE',
              label: `پرداختی و هزینه‌ها (${toPersianDigits(
                transactions.filter((t) => t.type === 'EXPENSE').length
              )})`,
            },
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

      {/* Ledger Table */}
      <div className="card-pearl overflow-hidden rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-[#F5DCE5] bg-[#FFF5F8] text-[#7E5A6B]">
              <tr>
                <th className="px-4 py-3.5 text-start font-medium">شماره سند</th>
                <th className="px-4 py-3.5 text-start font-medium">شرح تراکنش</th>
                <th className="px-4 py-3.5 text-start font-medium">سرفصل</th>
                <th className="px-4 py-3.5 text-start font-medium">روش پرداخت</th>
                <th className="px-4 py-3.5 text-start font-medium">تاریخ</th>
                <th className="px-4 py-3.5 text-start font-medium">مبلغ (تومان)</th>
                <th className="px-4 py-3.5 text-start font-medium">حذف</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8E7EE]">
              {filtered.map((trn) => (
                <tr key={trn.id} className="transition hover:bg-[#FFF9FB]">
                  <td className="px-4 py-3.5 font-bold text-[#27131D] tabular-nums whitespace-nowrap">
                    {trn.voucherCode}
                    {trn.relatedRefCode && (
                      <div className="mt-0.5 text-[11px] font-normal text-[#9D174D]">
                        عطف: {trn.relatedRefCode}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-[#27131D]">{trn.title}</div>
                    {trn.note && <div className="mt-0.5 text-[11px] text-[#7E5A6B]">{trn.note}</div>}
                  </td>
                  <td className="px-4 py-3.5 text-[#5F4050]">
                    {TRANSACTION_CATEGORY_LABELS[trn.category]}
                  </td>
                  <td className="px-4 py-3.5 text-[#5F4050]">{trn.paymentMethod}</td>
                  <td className="px-4 py-3.5 text-[#5F4050] tabular-nums whitespace-nowrap">
                    {trn.dateFa}
                  </td>
                  <td
                    className={`px-4 py-3.5 font-bold tabular-nums whitespace-nowrap ${
                      trn.type === 'INCOME' ? 'text-[#059669]' : 'text-[#E11D48]'
                    }`}
                  >
                    {trn.type === 'INCOME' ? '+' : '−'} {formatToman(trn.amountToman)}
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => deleteTransaction(trn.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-[#7E5A6B] transition hover:bg-[#FFF1F2] hover:text-[#E11D48]"
                      aria-label="حذف سند"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#27131D]/30 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-lg rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#F5DCE5] pb-3">
              <h3 className="text-base font-bold text-[#27131D]">ثبت سند دریافت یا پرداخت جدید</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7E5A6B] hover:bg-[#FCE7F3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setType('INCOME');
                    setCategory('SALES_DEPOSIT');
                  }}
                  className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                    type === 'INCOME'
                      ? 'border-[#059669] bg-[#ECFDF5] text-[#059669]'
                      : 'border-[#F5DCE5] bg-[#FFF5F8] text-[#7E5A6B]'
                  }`}
                >
                  سند دریافتی (درآمد)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setType('EXPENSE');
                    setCategory('TAILOR_WAGE');
                  }}
                  className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                    type === 'EXPENSE'
                      ? 'border-[#BE123C] bg-[#FFF1F2] text-[#E11D48]'
                      : 'border-[#F5DCE5] bg-[#FFF5F8] text-[#7E5A6B]'
                  }`}
                >
                  سند پرداختی (هزینه)
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">سرفصل مالی</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TransactionCategory)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  >
                    {(Object.keys(TRANSACTION_CATEGORY_LABELS) as TransactionCategory[]).map(
                      (c) => (
                        <option key={c} value={c}>
                          {TRANSACTION_CATEGORY_LABELS[c]}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">روش پرداخت</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  >
                    <option value="انتقال شبا">انتقال شبا</option>
                    <option value="کارت‌خوان مزون">کارت‌خوان مزون</option>
                    <option value="کارت به کارت">کارت به کارت</option>
                    <option value="نقدی">نقدی</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#7E5A6B]">شرح سند</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثلاً: پرداخت دستمزد سنگ‌دوزی یا دریافت بیعانه"
                  className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">مبلغ (تومان)</label>
                  <input
                    type="number"
                    required
                    value={amountToman}
                    onChange={(e) => setAmountToman(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">تاریخ</label>
                  <input
                    type="text"
                    value={dateFa}
                    onChange={(e) => setDateFa(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7E5A6B]">کد سفارش/فاکتور</label>
                  <input
                    type="text"
                    value={relatedRefCode}
                    onChange={(e) => setRelatedRefCode(e.target.value)}
                    placeholder="اختیاری"
                    className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
                  />
                </div>
              </div>

              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="یادداشت تکمیلی (اختیاری)"
                className="h-10 w-full rounded-xl border border-[#F5DCE5] bg-[#FFF5F8] px-3 outline-none focus:border-[#BE185D]"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#9D174D] py-3 text-xs font-bold text-white"
              >
                ثبت در دفتر کل حسابداری
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
