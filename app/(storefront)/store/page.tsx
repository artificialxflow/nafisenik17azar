'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Crown, Ruler, Search, ShoppingBag } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  CATEGORY_LABELS,
  toPersianDigits,
  type ProductCategory,
} from '@/src/types/maison';
import { getFabricSwatch } from '@/lib/swatches';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';

const CATEGORY_OPTIONS: { key: 'ALL' | ProductCategory; label: string }[] = [
  { key: 'ALL', label: 'همه آثار مزون' },
  { key: 'READY_TO_WEAR', label: CATEGORY_LABELS.READY_TO_WEAR },
  { key: 'SUIT_SET', label: CATEGORY_LABELS.SUIT_SET },
  { key: 'BLAZER', label: CATEGORY_LABELS.BLAZER },
  { key: 'EVENING_GOWN', label: CATEGORY_LABELS.EVENING_GOWN },
  { key: 'BRIDAL', label: CATEGORY_LABELS.BRIDAL },
];

export default function StorePage() {
  const { products, addToCart } = useMaison();
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProductCategory>('ALL');
  const [search, setSearch] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCategory === 'ALL' || p.category === selectedCategory;
      const q = search.trim();
      const matchSearch =
        !q ||
        p.titleFa.includes(q) ||
        p.subtitleFa.includes(q) ||
        p.fabric.includes(q) ||
        p.sku.includes(q);
      return matchCat && matchSearch;
    });
  }, [products, selectedCategory, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#F5DCE5] pb-7 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9D174D]">
            <Crown className="h-4 w-4 text-[#D49A89]" />
            <span>فروشگاه و کالکشن‌های مزون نفیسه نیک</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#27131D] sm:text-3xl">
            کالکشن‌های آماده و دوخت سفارشی
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#7E5A6B]">
            تمامی آثار با انتخاب رنگ پارچه، سایز استاندارد یا دوخت بر اساس اندازه‌های شخصی شما قابل
            سفارش هستند.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E5A6B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو در نام لباس، پارچه یا کد اثر..."
            className="h-11 w-full rounded-full border border-[#F5DCE5] bg-white pe-4 ps-11 text-sm text-[#27131D] placeholder:text-[#7E5A6B]/70 outline-none transition focus:border-[#BE185D]"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {CATEGORY_OPTIONS.map((cat) => {
          const active = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelectedCategory(cat.key)}
              className={`rounded-full px-4.5 py-2 text-xs font-medium whitespace-nowrap transition ${
                active
                  ? 'bg-gradient-to-l from-[#BE185D] to-[#9D174D] text-white shadow-sm shadow-[#9D174D]/25'
                  : 'border border-[#F5DCE5] bg-white text-[#7E5A6B] hover:border-[#FBCFE8] hover:bg-[#FFF5F8] hover:text-[#9D174D]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="card-pearl mt-10 rounded-3xl p-12 text-center">
          <p className="text-sm font-bold text-[#27131D]">محصولی با این فیلتر یافت نشد.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('ALL');
              setSearch('');
            }}
            className="mt-4 rounded-full bg-[#9D174D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#BE185D]"
          >
            نمایش همه محصولات
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const activeSize = selectedSizes[product.id] ?? product.sizes[0] ?? '۳۸';
            const activeColor = selectedColors[product.id] ?? product.colors[0] ?? 'عاجی گرم';

            return (
              <div
                key={product.id}
                className="card-pearl card-pearl-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative overflow-hidden">
                  <CoutureMedia
                    src={product.image}
                    alt={product.titleFa}
                    aspectClass="aspect-[4/4.6]"
                  />

                  <div className="absolute inset-x-4 bottom-4 translate-y-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => addToCart(product.id, activeSize, activeColor)}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-xs font-bold text-[#9D174D] shadow-[0_10px_24px_-8px_rgba(39,19,29,0.25)] backdrop-blur-md transition hover:bg-[#9D174D] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>
                        {product.inStock
                          ? `سفارش سریع · سایز ${activeSize}`
                          : 'ناموجود — قابل سفارش دوخت شخصی'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#7E5A6B]">
                    <span className="font-medium text-[#9D174D]">
                      {CATEGORY_LABELS[product.category]}
                    </span>
                    <span className="tabular-nums">
                      کد {product.sku} · {toPersianDigits(product.leadTimeDays)} روز کاری
                    </span>
                  </div>

                  <h2 className="mt-2 text-base font-bold text-[#27131D]">{product.titleFa}</h2>
                  <p className="mt-1 text-xs leading-6 text-[#7E5A6B]">{product.description}</p>

                  <div className="mt-3 text-xs text-[#7E5A6B]">
                    <span className="font-medium text-[#27131D]">جنس پارچه:</span> {product.fabric}
                  </div>

                  {/* Interactive Fabric Color Swatches */}
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-[11px]">
                      <span className="font-medium text-[#7E5A6B]">رنگ‌بندی پارچه</span>
                      <span className="font-medium text-[#27131D]">{activeColor}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {product.colors.map((clr) => {
                        const swatch = getFabricSwatch(clr);
                        const isPicked = activeColor === clr;
                        return (
                          <button
                            key={clr}
                            type="button"
                            onClick={() =>
                              setSelectedColors((prev) => ({ ...prev, [product.id]: clr }))
                            }
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                              isPicked
                                ? 'border-[#9D174D] bg-[#FCE7F3]/75 text-[#9D174D]'
                                : 'border-[#F5DCE5] bg-[#FFF9FB] text-[#7E5A6B] hover:border-[#FBCFE8]'
                            }`}
                          >
                            <span
                              className="h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-[#D49A89]/60"
                              style={{
                                background: swatch.secondaryHex
                                  ? `linear-gradient(135deg, ${swatch.hex} 52%, ${swatch.secondaryHex} 52%)`
                                  : swatch.hex,
                              }}
                            />
                            <span>{clr}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Size Picker Pills */}
                  <div className="mt-4">
                    <div className="mb-1.5 text-[11px] font-medium text-[#7E5A6B]">انتخاب سایز</div>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((sz) => {
                        const isPicked = activeSize === sz;
                        return (
                          <button
                            key={sz}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                            }
                            className={`rounded-full px-3 py-1 text-xs font-medium transition tabular-nums ${
                              isPicked
                                ? 'bg-[#9D174D] text-white'
                                : 'border border-[#F5DCE5] bg-[#FFF9FB] text-[#7E5A6B] hover:border-[#FBCFE8] hover:text-[#9D174D]'
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-2 border-t border-[#F5DCE5] pt-4">
                      <div>
                        <PriceDisplay priceToman={product.priceToman} size="lg" />
                        <div className="mt-0.5 text-[11px] text-[#7E5A6B] tabular-nums">
                          {product.inStock
                            ? `موجود (${toPersianDigits(product.stockCount)} عدد)`
                            : 'تکمیل ظرفیت آماده'}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {product.isBespoke && (
                          <Link
                            href="/bespoke"
                            prefetch
                            title="سفارش دوخت شخصی"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EBC9BE] bg-[#FFF5F8] text-[#9D174D] transition hover:bg-[#FCE7F3]"
                            aria-label="سفارش دوخت شخصی"
                          >
                            <Ruler className="h-4 w-4" />
                          </Link>
                        )}
                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => addToCart(product.id, activeSize, activeColor)}
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-4 text-xs font-bold text-white shadow-sm shadow-[#9D174D]/25 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>انتخاب و سفارش</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
