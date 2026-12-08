'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  CalendarClock,
  ChevronLeft,
  Crown,
  Factory,
  Home,
  LayoutDashboard,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Store,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { toPersianDigits } from '@/src/types/maison';
import { BrandLogo } from './BrandLogo';

interface NavGroup {
  heading: string;
  items: {
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeKey?: 'orders' | 'fittings' | 'lowStock';
  }[];
}

const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    heading: 'مدیریت و فروش',
    items: [
      { href: '/dashboard', label: 'داشبورد مزون', icon: LayoutDashboard },
      { href: '/orders', label: 'فروش و سفارش‌ها', icon: ShoppingBag, badgeKey: 'orders' },
      { href: '/customers', label: 'مشتریان و سایزها', icon: Users },
    ],
  },
  {
    heading: 'تولید و کارگاه',
    items: [
      { href: '/production', label: 'خط تولید و کارگاه', icon: Factory },
      { href: '/fittings', label: 'نوبت‌های پرو و مشاوره', icon: CalendarClock, badgeKey: 'fittings' },
    ],
  },
  {
    heading: 'مالی و تدارکات',
    items: [
      { href: '/accounting', label: 'حسابداری و مالی', icon: Wallet },
      { href: '/purchases', label: 'خریدها و انبار پارچه', icon: Package, badgeKey: 'lowStock' },
    ],
  },
  {
    heading: 'ویترین و تنظیمات',
    items: [
      { href: '/storefront-admin', label: 'مدیریت ویترین و سایت', icon: Store },
      { href: '/settings', label: 'تنظیمات مزون', icon: Settings },
    ],
  },
];

const STOREFRONT_SHORTCUTS = [
  { href: '/', label: 'صفحه اصلی سایت' },
  { href: '/store', label: 'فروشگاه و کالکشن‌ها' },
  { href: '/bespoke', label: 'سایزتو بگیر' },
  { href: '/appointments', label: 'رزرو وقت پرو' },
  { href: '/lookbook', label: 'مجله استایل' },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { settings, adminSearch, setAdminSearch, orders, appointments, materials } = useMaison();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const activeOrdersCount = orders.filter((o) => o.stage !== 'DELIVERED').length;
  const pendingFittingsCount = appointments.filter(
    (a) => a.status === 'PENDING' || a.status === 'CONFIRMED'
  ).length;
  const lowStockCount = materials.filter((m) => m.quantity <= m.minThreshold).length;

  const getBadgeCount = (key?: 'orders' | 'fittings' | 'lowStock') => {
    if (key === 'orders') return activeOrdersCount;
    if (key === 'fittings') return pendingFittingsCount;
    if (key === 'lowStock') return lowStockCount;
    return 0;
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[#FFF5F8]/95 text-[#27131D] backdrop-blur-xl">
      <div className="flex h-20 shrink-0 items-center justify-between border-b border-[#F3D5E0] px-5">
        <Link href="/dashboard" prefetch onClick={() => isMobile && setDrawerOpen(false)}>
          <BrandLogo variant="dark" subtitle="پنل مدیریت مزون" />
        </Link>
        {isMobile && (
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3D5E0] bg-white text-[#9D174D]"
            aria-label="بستن منو"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="maison-scroll flex-1 space-y-5 px-3.5 py-5">
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.heading}>
            <div className="mb-2 px-3.5 text-[11px] font-medium text-[#7E5A6B]">
              {group.heading}
            </div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                const badgeCount = getBadgeCount(item.badgeKey);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch
                    onClick={() => isMobile && setDrawerOpen(false)}
                    className={`group relative flex items-center justify-between rounded-full px-3.5 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
                      active
                        ? 'text-[#9D174D]'
                        : 'text-[#7E5A6B] hover:bg-white/80 hover:text-[#27131D]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={isMobile ? 'admin-active-nav-mobile' : 'admin-active-nav'}
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-[#FBCFE8] bg-[#FCE7F3] shadow-[0_6px_18px_-10px_rgba(157,23,77,0.28)]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2.5 whitespace-nowrap">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active
                            ? 'text-[#9D174D]'
                            : 'text-[#D49A89] group-hover:text-[#BE185D]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>

                    {badgeCount > 0 && (
                      <span
                        className={`relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                          item.badgeKey === 'lowStock'
                            ? 'bg-[#E11D48] text-white'
                            : active
                            ? 'bg-white text-[#9D174D]'
                            : 'bg-[#FCE7F3] text-[#9D174D]'
                        }`}
                      >
                        {toPersianDigits(badgeCount)}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        <div className="border-t border-[#F3D5E0] pt-4">
          <div className="mb-2 px-3.5 text-[11px] font-medium text-[#7E5A6B]">
            دسترسی سریع به ویترین
          </div>
          <div className="space-y-1">
            {STOREFRONT_SHORTCUTS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                onClick={() => isMobile && setDrawerOpen(false)}
                className="flex items-center justify-between rounded-full px-3.5 py-2 text-xs text-[#7E5A6B] transition hover:bg-white/80 hover:text-[#9D174D]"
              >
                <span>{link.label}</span>
                <ChevronLeft className="h-3.5 w-3.5 text-[#D49A89]" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t border-[#F3D5E0] p-4">
        <Link
          href="/"
          prefetch
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#EBC9BE] bg-white px-4 py-2.5 text-xs font-bold text-[#9D174D] shadow-sm transition hover:border-[#FBCFE8] hover:bg-[#FCE7F3]/60"
        >
          <Home className="h-4 w-4 text-[#D49A89]" />
          <span>مشاهده ویترین مشتریان</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#FFF9FB] text-[#27131D]">
      {/* Persistent Desktop Light Blush Sidebar */}
      <aside className="hidden h-screen w-[272px] shrink-0 border-e border-[#F3D5E0] lg:block">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-[#27131D]/30 backdrop-blur-[2px] lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 start-0 z-50 w-[280px] border-e border-[#F3D5E0] shadow-2xl lg:hidden"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Shell with Unified Jitter-Free Scroll */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="z-30 flex h-20 shrink-0 items-center justify-between gap-4 border-b border-[#F5DCE5] bg-white/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F5DCE5] bg-white text-[#27131D] lg:hidden"
              aria-label="باز کردن منوی مدیریت"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="hidden items-center gap-2 text-xs font-medium text-[#7E5A6B] xl:flex whitespace-nowrap">
              <Crown className="h-4 w-4 text-[#D49A89]" />
              <span>{settings.activeStudioLabel}</span>
            </div>

            <div className="relative max-w-md flex-1">
              <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E5A6B]" />
              <input
                type="text"
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                placeholder="جستجو در سفارش‌ها، مشتریان، فاکتورها و انبار..."
                className="h-10 w-full rounded-full border border-[#F5DCE5] bg-[#FFF9FB] pe-4 ps-10 text-sm text-[#27131D] placeholder:text-[#7E5A6B]/70 outline-none transition focus:border-[#BE185D] focus:bg-white"
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#F5DCE5] bg-white text-[#7E5A6B] transition hover:border-[#FBCFE8] hover:bg-[#FFF5F8] hover:text-[#9D174D]"
                aria-label="اعلان‌های مزون"
              >
                <Bell className="h-4 w-4" />
                {lowStockCount + pendingFittingsCount > 0 && (
                  <span className="absolute -end-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E11D48] px-1 text-[10px] font-bold text-white tabular-nums">
                    {toPersianDigits(lowStockCount + pendingFittingsCount)}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="card-pearl absolute end-0 mt-2 w-80 rounded-3xl p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#27131D]">یادآورهای روز مزون</span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-xs text-[#7E5A6B] hover:text-[#9D174D]"
                      >
                        بستن
                      </button>
                    </div>
                    <div className="space-y-2.5 text-xs leading-6">
                      <div className="rounded-2xl bg-[#FFF5F8] p-3 text-[#27131D]">
                        <span className="font-bold text-[#9D174D] tabular-nums">
                          {toPersianDigits(activeOrdersCount)}
                        </span>{' '}
                        سفارش فعال در خط تولید و کارگاه دوخت در حال اجراست.
                      </div>
                      <div className="rounded-2xl bg-[#FFF5F8] p-3 text-[#27131D]">
                        <span className="font-bold text-[#9D174D] tabular-nums">
                          {toPersianDigits(pendingFittingsCount)}
                        </span>{' '}
                        نوبت پرو و مشاوره در برنامه پیش‌رو ثبت شده است.
                      </div>
                      {lowStockCount > 0 && (
                        <div className="rounded-2xl bg-[#FFF1F2] p-3 text-[#E11D48]">
                          هشدار انبار:{' '}
                          <span className="font-bold tabular-nums">
                            {toPersianDigits(lowStockCount)}
                          </span>{' '}
                          قلم پارچه یا خرج‌کار به حداقل موجودی رسیده است.
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2.5 border-s border-[#F5DCE5] ps-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#FCE7F3] to-[#FBCFE8] text-sm font-bold text-[#9D174D] ring-1 ring-[#EBC9BE]">
                ن
              </div>
              <div className="hidden leading-tight sm:block">
                <div className="text-xs font-bold text-[#27131D]">{settings.managerName}</div>
                <div className="text-[11px] text-[#7E5A6B]">{settings.managerRole}</div>
              </div>
            </div>
          </div>
        </header>

        <main className="maison-scroll flex-1">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
