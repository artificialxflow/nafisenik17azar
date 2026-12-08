'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CalendarClock,
  Crown,
  Ruler,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { CATEGORY_LABELS, toPersianDigits } from '@/src/types/maison';
import { getFabricSwatch } from '@/lib/swatches';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';

export default function HomePage() {
  const { products, collections, looks, storefrontConfig, settings, addToCart } = useMaison();
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [quickSizeProductId, setQuickSizeProductId] = useState<string | null>(null);

  const featuredProducts = products.filter((p) => p.featuredOnHome && p.inStock).slice(0, 4);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);
  const featuredLooks = looks.slice(0, 2);

  return (
    <div className="space-y-20 pb-8">
      {/* Luminous Silk Editorial Hero with Arch Frame */}
      <section className="hero-silk-glow relative overflow-hidden border-b border-[#F5DCE5]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 start-12 h-72 w-72 rounded-full bg-[#FBCFE8]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 end-16 h-80 w-80 rounded-full bg-[#D49A89]/20 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9D174D]">
              <Crown className="h-4 w-4 text-[#D49A89]" />
              <span>{settings.taglineFa}</span>
              <span aria-hidden="true" className="text-[#D49A89]">·</span>
              <span className="text-[#7E5A6B]">{storefrontConfig.heroKicker}</span>
            </div>

            <h1 className="text-balance mt-4 text-3xl font-bold leading-[1.35] text-[#27131D] sm:text-4xl lg:text-[42px]">
              {storefrontConfig.heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-8 text-[#7E5A6B] sm:text-base">
              {storefrontConfig.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/store"
                prefetch
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(157,23,77,0.45)] transition hover:brightness-105"
              >
                <span>{storefrontConfig.heroPrimaryCta}</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>

              <Link
                href="/bespoke"
                prefetch
                className="inline-flex items-center gap-2 rounded-full border border-[#EBC9BE] bg-white px-7 py-3.5 text-sm font-bold text-[#9D174D] shadow-[0_8px_24px_-12px_rgba(190,24,93,0.12)] transition hover:border-[#FBCFE8] hover:bg-[#FCE7F3]/55"
              >
                <Ruler className="h-4 w-4 text-[#D49A89]" />
                <span>{storefrontConfig.heroSecondaryCta}</span>
              </Link>
            </div>

            {/* 4 Key Value Pillars from Live CMS */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {storefrontConfig.featureCards.map((card) => (
                <div key={card.id} className="card-pearl rounded-3xl p-4">
                  <div className="text-[11px] font-medium text-[#9D174D]">{card.label}</div>
                  <div className="mt-1 text-sm font-bold text-[#27131D]">{card.value}</div>
                  <div className="mt-1 text-[11px] leading-5 text-[#7E5A6B]">{card.meta}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Editorial Arch Frame (Hero Campaign) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-6"
          >
            <div className="group relative w-full max-w-[490px] rounded-b-3xl rounded-t-full border border-[#EBC9BE]/85 bg-white/90 p-3 shadow-[0_24px_60px_-22px_rgba(157,23,77,0.18)] backdrop-blur-sm">
              <div className="relative overflow-hidden rounded-b-[20px] rounded-t-full">
                <CoutureMedia
                  src="/images/hero-vatan-campaign.jpg"
                  alt={storefrontConfig.heroBannerTitle}
                  aspectClass="aspect-[3/3.85]"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#27131D]/70 via-[#27131D]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-center text-white sm:p-7">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FBCFE8]">
                    <Sparkles className="h-3.5 w-3.5 text-[#EBC9BE]" />
                    <span>{storefrontConfig.heroBannerSubtitle}</span>
                  </div>
                  <div className="mt-1 text-lg font-bold">{storefrontConfig.heroBannerTitle}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collection Pieces */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#9D174D]">{storefrontConfig.featuredSubtitle}</p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#27131D] sm:text-3xl">
              {storefrontConfig.featuredTitle}
            </h2>
          </div>

          <Link
            href="/store"
            prefetch
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F5DCE5] bg-white px-4 py-2 text-xs font-medium text-[#9D174D] transition hover:border-[#FBCFE8] hover:bg-[#FCE7F3]/50"
          >
            <span>مشاهده تمامی آثار فروشگاه</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayProducts.map((product) => {
            const activeColor = selectedColors[product.id] ?? product.colors[0] ?? 'عاجی گرم';
            const isQuickOpen = quickSizeProductId === product.id;

            return (
              <div
                key={product.id}
                className="card-pearl card-pearl-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative overflow-hidden">
                  <CoutureMedia
                    src={product.image}
                    alt={product.titleFa}
                    aspectClass="aspect-[3/4]"
                  />

                  {/* Soft hover quick-action pill */}
                  <div
                    className={`absolute inset-x-3 bottom-3 transition-all duration-200 ${
                      isQuickOpen
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
                    }`}
                  >
                    {isQuickOpen ? (
                      <div className="rounded-2xl border border-[#F5DCE5] bg-white/95 p-2.5 shadow-lg backdrop-blur-md">
                        <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-[#7E5A6B]">
                          <span>سایز مورد نظر:</span>
                          <button
                            type="button"
                            onClick={() => setQuickSizeProductId(null)}
                            className="text-[#9D174D] hover:underline"
                          >
                            بستن
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {product.sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => {
                                addToCart(product.id, sz, activeColor);
                                setQuickSizeProductId(null);
                              }}
                              className="rounded-full border border-[#F5DCE5] bg-[#FFF5F8] px-2.5 py-1 text-[11px] font-bold text-[#27131D] tabular-nums transition hover:border-[#9D174D] hover:bg-[#9D174D] hover:text-white"
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setQuickSizeProductId(product.id)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white/95 px-4 py-2.5 text-xs font-bold text-[#9D174D] shadow-[0_10px_24px_-8px_rgba(39,19,29,0.28)] backdrop-blur-md transition hover:bg-[#9D174D] hover:text-white"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>انتخاب سایز و سفارش</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#7E5A6B]">
                    <span>{CATEGORY_LABELS[product.category]}</span>
                    <span className="tabular-nums">کد {product.sku}</span>
                  </div>

                  <h3 className="mt-1.5 text-sm font-bold text-[#27131D]">{product.titleFa}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#7E5A6B]">
                    {product.subtitleFa}
                  </p>

                  {/* Interactive Fabric Color Swatches */}
                  <div className="mt-3.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5" role="group" aria-label="رنگ‌بندی پارچه">
                      {product.colors.map((clr) => {
                        const swatch = getFabricSwatch(clr);
                        const isSelected = activeColor === clr;
                        return (
                          <button
                            key={clr}
                            type="button"
                            title={clr}
                            aria-label={`انتخاب رنگ ${clr}`}
                            onClick={() =>
                              setSelectedColors((prev) => ({ ...prev, [product.id]: clr }))
                            }
                            className={`h-5 w-5 rounded-full transition-transform ${
                              isSelected
                                ? 'scale-110 ring-2 ring-[#9D174D] ring-offset-2 ring-offset-white'
                                : 'ring-1 ring-[#EBC9BE] hover:scale-105'
                            }`}
                            style={{
                              background: swatch.secondaryHex
                                ? `linear-gradient(135deg, ${swatch.hex} 52%, ${swatch.secondaryHex} 52%)`
                                : swatch.hex,
                            }}
                          />
                        );
                      })}
                    </div>
                    <span className="truncate text-[11px] text-[#7E5A6B]">{activeColor}</span>
                  </div>

                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between gap-2 border-t border-[#F5DCE5] pt-3.5">
                      <PriceDisplay priceToman={product.priceToman} />
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(product.id, product.sizes[0] ?? '۳۸', activeColor)
                        }
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F3] px-3.5 py-1.5 text-xs font-bold text-[#9D174D] transition hover:bg-[#9D174D] hover:text-white"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>افزودن</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Signature Collections Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-xs font-medium text-[#9D174D]">دسته‌بندی مجموعه‌های مزون</p>
          <h2 className="mt-1.5 text-2xl font-bold text-[#27131D]">کالکشن‌های فصلی و اختصاصی</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {collections.map((col) => (
            <Link
              key={col.id}
              href="/store"
              prefetch
              className="card-pearl card-pearl-hover group overflow-hidden rounded-3xl"
            >
              <CoutureMedia src={col.coverImage} alt={col.titleFa} aspectClass="aspect-[16/10]" />
              <div className="p-5">
                <div className="text-xs font-medium text-[#9D174D]">{col.season}</div>
                <h3 className="mt-1 text-base font-bold text-[#27131D]">{col.titleFa}</h3>
                <p className="mt-2 text-xs leading-6 text-[#7E5A6B]">{col.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Luminous Bespoke Craftsmanship Spotlight */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-[#F3D5E0] bg-gradient-to-l from-[#FCE7F3]/75 via-[#FFF6F9] to-[#FDF1EC] shadow-[0_18px_50px_-20px_rgba(157,23,77,0.14)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -start-16 h-64 w-64 rounded-full bg-[#FBCFE8]/45 blur-3xl"
          />
          <div className="relative grid grid-cols-1 items-center gap-8 p-8 sm:p-11 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9D174D]">
                <Crown className="h-4 w-4 text-[#D49A89]" />
                <span>{storefrontConfig.craftKicker}</span>
              </div>
              <h2 className="text-balance mt-3 text-2xl font-bold leading-relaxed text-[#27131D] sm:text-3xl">
                {storefrontConfig.craftTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-8 text-[#7E5A6B]">
                {storefrontConfig.craftDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/bespoke"
                  prefetch
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_26px_-10px_rgba(157,23,77,0.42)] transition hover:brightness-105"
                >
                  <Ruler className="h-4 w-4" />
                  <span>ثبت اندازه‌ها و دوخت شخصی</span>
                </Link>
                <Link
                  href="/appointments"
                  prefetch
                  className="inline-flex items-center gap-2 rounded-full border border-[#EBC9BE] bg-white px-6 py-3 text-sm font-bold text-[#9D174D] transition hover:bg-[#FFF5F8]"
                >
                  <CalendarClock className="h-4 w-4 text-[#D49A89]" />
                  <span>رزرو وقت پرو و مشاوره</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="group overflow-hidden rounded-3xl border border-white bg-white p-2 shadow-[0_16px_38px_-14px_rgba(157,23,77,0.16)]">
                <CoutureMedia
                  src="/images/lookbook-dubai-atelier.jpg"
                  alt="کارگاه دوخت مزون نفیسه نیک"
                  aspectClass="aspect-[4/3]"
                  className="rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Lookbook Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#9D174D]">مجله استایل و خرید مستقیم</p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#27131D]">پیشنهادهای استایلینگ مزون</h2>
          </div>

          <Link
            href="/lookbook"
            prefetch
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F5DCE5] bg-white px-4 py-2 text-xs font-medium text-[#9D174D] transition hover:border-[#FBCFE8] hover:bg-[#FCE7F3]/50"
          >
            <span>مشاهده کامل مجله استایل</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredLooks.map((look) => (
            <Link
              key={look.id}
              href="/lookbook"
              prefetch
              className="card-pearl card-pearl-hover group grid grid-cols-1 overflow-hidden rounded-3xl sm:grid-cols-5"
            >
              <div className="sm:col-span-2">
                <CoutureMedia
                  src={look.coverImage}
                  alt={look.titleFa}
                  aspectClass="aspect-[4/4] sm:h-full"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:col-span-3">
                <div>
                  <div className="text-[11px] font-medium text-[#9D174D]">
                    {look.categoryLabel} · {look.durationLabel}
                  </div>
                  <h3 className="mt-2 text-base font-bold leading-7 text-[#27131D]">
                    {look.titleFa}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#7E5A6B]">{look.stylistTip}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F5DCE5] pt-3 text-xs font-medium text-[#9D174D]">
                  <span>{toPersianDigits(look.productIds.length)} آیتم قابل سفارش</span>
                  <span>مشاهده استایل ←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
