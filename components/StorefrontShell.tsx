'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Crown, LayoutDashboard, Menu, ShoppingBag, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { toPersianDigits } from '@/src/types/maison';
import { BrandLogo } from './BrandLogo';
import { CartDrawer } from './CartDrawer';

const NAV_ITEMS = [
  { href: '/', label: 'صفحه اصلی' },
  { href: '/store', label: 'فروشگاه و کالکشن‌ها' },
  { href: '/bespoke', label: 'سایزتو بگیر' },
  { href: '/appointments', label: 'رزرو وقت پرو' },
  { href: '/lookbook', label: 'مجله استایل' },
];

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { cart, setCartOpen, settings } = useMaison();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9FB] text-[#27131D]">
      <header className="sticky top-0 z-40 border-b border-[#F5DCE5]/90 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" prefetch className="shrink-0">
            <BrandLogo variant="dark" />
          </Link>

          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="منوی اصلی ویترین">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  className={`relative rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    active ? 'text-[#9D174D]' : 'text-[#7E5A6B] hover:text-[#27131D]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="storefront-active-nav"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#FCE7F3]"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#F5DCE5] bg-white px-4 text-sm font-medium text-[#27131D] whitespace-nowrap transition hover:border-[#FBCFE8] hover:bg-[#FFF5F8]"
              aria-label="باز کردن سبد خرید"
            >
              <ShoppingBag className="h-4 w-4 text-[#9D174D]" />
              <span className="hidden sm:inline">سبد سفارش</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E11D48] px-1.5 text-[11px] font-bold text-white tabular-nums">
                  {toPersianDigits(cartCount)}
                </span>
              )}
            </button>

            <Link
              href="/dashboard"
              prefetch
              className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-4.5 text-sm font-medium text-white whitespace-nowrap shadow-[0_8px_22px_-8px_rgba(157,23,77,0.45)] transition hover:brightness-105"
            >
              <LayoutDashboard className="h-4 w-4 text-[#FBCFE8]" />
              <span>پنل مدیریت</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5DCE5] bg-white text-[#27131D] lg:hidden"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-[#F5DCE5] bg-white lg:hidden"
            >
              <div className="space-y-1.5 px-4 py-4">
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block rounded-full px-4 py-2.5 text-sm font-medium transition ${
                        active
                          ? 'bg-[#FCE7F3] text-[#9D174D]'
                          : 'text-[#7E5A6B] hover:bg-[#FFF5F8] hover:text-[#27131D]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-20 border-t border-[#F5DCE5] bg-gradient-to-b from-[#FFF5F8] to-[#FCE7F3]/55 text-[#27131D]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="md:col-span-2">
            <BrandLogo variant="dark" />
            <p className="mt-4 max-w-md text-sm leading-7 text-[#7E5A6B]">
              {settings.maisonName}؛ طراح و تولیدکننده کالکشن‌های آماده، لباس‌های شب و عروس سفارشی و
              استایلینگ اختصاصی با ظرافت دوخت دست‌ساز.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#9D174D]">
              <Crown className="h-4 w-4 text-[#D49A89]" />
              <span>{settings.taglineFa}</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#27131D]">بخش‌های ویترین</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#7E5A6B]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch className="transition hover:text-[#9D174D]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#27131D]">ارتباط با مزون</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-[#7E5A6B]">
              <li>{settings.addressFa}</li>
              <li className="tabular-nums">{settings.phoneFa}</li>
              <li>{settings.workingHoursFa}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#F3D5E0]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#7E5A6B] sm:flex-row sm:px-6 lg:px-8">
            <span>تمامی حقوق طراحی و محتوا متعلق به {settings.maisonName} است.</span>
            <span>کلیه مبالغ به تومان درج شده است</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
