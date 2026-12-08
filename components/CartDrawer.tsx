'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { formatToman, toPersianDigits } from '@/src/types/maison';
import { getFabricSwatch } from '@/lib/swatches';
import { CoutureMedia } from './CoutureMedia';

export function CartDrawer() {
  const {
    cart,
    products,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    checkoutCart,
  } = useMaison();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const enrichedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((i): i is NonNullable<typeof i> => i !== null);

  const totalToman = enrichedItems.reduce(
    (sum, item) => sum + item.product.priceToman * item.quantity,
    0
  );

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    const order = checkoutCart(customerName, customerPhone, customerCity);
    if (order) {
      setSubmittedCode(order.orderCode);
      setCustomerName('');
      setCustomerPhone('');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => {
              setCartOpen(false);
              setSubmittedCode(null);
            }}
            className="fixed inset-0 z-50 bg-[#27131D]/30 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 start-0 z-50 flex w-full max-w-md flex-col border-e border-[#F5DCE5] bg-white shadow-[0_20px_60px_-20px_rgba(157,23,77,0.22)]"
          >
            <div className="flex items-center justify-between border-b border-[#F5DCE5] bg-[#FFF9FB] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FCE7F3] text-[#9D174D]">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#27131D]">سبد سفارش مزون</h2>
                  <span className="text-[11px] font-medium text-[#7E5A6B] tabular-nums">
                    {toPersianDigits(enrichedItems.reduce((a, b) => a + b.quantity, 0))} آیتم انتخاب‌شده
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setSubmittedCode(null);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5DCE5] bg-white text-[#7E5A6B] transition hover:border-[#FBCFE8] hover:bg-[#FCE7F3] hover:text-[#9D174D]"
                aria-label="بستن سبد خرید"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="maison-scroll flex-1 px-6 py-5">
              {submittedCode ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-base font-bold text-[#27131D]">سفارش شما با موفقیت ثبت شد</h3>
                  <p className="mt-2 text-sm text-[#7E5A6B]">
                    کد پیگیری سفارش شما:{' '}
                    <span className="font-bold text-[#9D174D] tabular-nums">{submittedCode}</span>
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-6 text-[#7E5A6B]">
                    این سفارش بلافاصله در بخش «فروش و سفارش‌ها» و «خط تولید کارگاه» پنل مدیریت ثبت شده است.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedCode(null);
                      setCartOpen(false);
                    }}
                    className="mt-6 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-6 py-2.5 text-sm font-medium text-white shadow-md shadow-[#9D174D]/20 transition hover:brightness-105"
                  >
                    ادامه مشاهده کالکشن‌ها
                  </button>
                </div>
              ) : enrichedItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FCE7F3] text-[#9D174D]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-bold text-[#27131D]">سبد سفارش شما خالی است</p>
                  <p className="mt-1.5 max-w-xs text-xs leading-6 text-[#7E5A6B]">
                    آیتم‌های منتخب خود را از کالکشن‌های آماده مزون نفیسه نیک انتخاب کنید.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enrichedItems.map((item) => {
                    const swatch = getFabricSwatch(item.color);
                    return (
                      <div
                        key={`${item.productId}-${item.size}`}
                        className="flex gap-3.5 rounded-3xl border border-[#F5DCE5] bg-[#FFF9FB] p-3"
                      >
                        <div className="w-20 shrink-0 overflow-hidden rounded-2xl">
                          <CoutureMedia
                            src={item.product.image}
                            alt={item.product.titleFa}
                            aspectClass="aspect-[3/4]"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="truncate text-sm font-bold text-[#27131D]">
                                {item.product.titleFa}
                              </h3>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.productId, item.size)}
                                className="rounded-full p-1 text-[#7E5A6B] transition hover:bg-[#FCE7F3] hover:text-[#E11D48]"
                                aria-label="حذف آیتم"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#7E5A6B]">
                              <span>سایز {item.size}</span>
                              <span aria-hidden="true">·</span>
                              <span
                                className="inline-block h-2.5 w-2.5 rounded-full border border-[#D49A89]/60"
                                style={{ backgroundColor: swatch.hex }}
                              />
                              <span>{item.color}</span>
                            </div>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F5DCE5] bg-white px-2.5 py-1">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.size, -1)}
                                className="text-[#7E5A6B] hover:text-[#9D174D]"
                                aria-label="کاهش تعداد"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-4 text-center text-xs font-bold text-[#27131D] tabular-nums">
                                {toPersianDigits(item.quantity)}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.productId, item.size, 1)}
                                className="text-[#7E5A6B] hover:text-[#9D174D]"
                                aria-label="افزایش تعداد"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="text-xs font-bold text-[#9D174D] tabular-nums">
                              {formatToman(item.product.priceToman * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {enrichedItems.length > 0 && !submittedCode && (
              <form
                onSubmit={handleCheckout}
                className="border-t border-[#F5DCE5] bg-[#FFF5F8] px-6 py-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#7E5A6B]">جمع کل سفارش</span>
                  <span className="text-base font-bold text-[#27131D] tabular-nums">
                    {formatToman(totalToman)}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="نام و نام خانوادگی شما"
                    className="w-full rounded-2xl border border-[#F5DCE5] bg-white px-4 py-2.5 text-sm text-[#27131D] placeholder:text-[#7E5A6B]/70 outline-none transition focus:border-[#BE185D]"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="شماره تماس (۰۹۱۲...)"
                      className="w-full rounded-2xl border border-[#F5DCE5] bg-white px-4 py-2.5 text-sm text-[#27131D] placeholder:text-[#7E5A6B]/70 outline-none transition focus:border-[#BE185D] tabular-nums"
                    />
                    <select
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="w-full rounded-2xl border border-[#F5DCE5] bg-white px-3.5 py-2.5 text-sm text-[#27131D] outline-none transition focus:border-[#BE185D]"
                    >
                      <option value="تهران">تهران</option>
                      <option value="شیراز">شیراز</option>
                      <option value="اصفهان">اصفهان</option>
                      <option value="مشهد">مشهد</option>
                      <option value="تبریز">تبریز</option>
                      <option value="سایر شهرها">سایر شهرها</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 w-full rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] py-3 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(157,23,77,0.45)] transition hover:brightness-105"
                >
                  ثبت نهایی سفارش در مزون
                </button>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
