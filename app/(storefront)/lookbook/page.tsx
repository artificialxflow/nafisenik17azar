'use client';

import React, { useState } from 'react';
import { Play, ShoppingBag, Sparkles } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { getFabricSwatch } from '@/lib/swatches';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';

export default function LookbookPage() {
  const { looks, products, addToCart } = useMaison();
  const [activeLookId, setActiveLookId] = useState<string>(looks[0]?.id ?? '');

  const currentLook = looks.find((l) => l.id === activeLookId) ?? looks[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#F5DCE5] pb-7">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9D174D]">
          <Sparkles className="h-4 w-4 text-[#D49A89]" />
          <span>مجله استایل و خرید مستقیم</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-[#27131D] sm:text-3xl">
          مجله استایل مزون نفیسه نیک
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#7E5A6B]">
          ایده‌های استایلینگ، پشت‌پرده دوخت کارگاه و امکان سفارش مستقیم آیتم‌های استفاده‌شده در هر
          استایل.
        </p>
      </div>

      {/* Interactive Featured Look with Editorial Arch Frame */}
      {currentLook && (
        <div className="card-pearl mt-8 overflow-hidden rounded-[32px] bg-gradient-to-l from-white via-[#FFFBFD] to-[#FFF4F8]">
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
            <div className="flex justify-center lg:col-span-5">
              <div className="group relative w-full max-w-[400px] rounded-b-3xl rounded-t-full border border-[#EBC9BE] bg-white p-2.5 shadow-[0_20px_50px_-20px_rgba(157,23,77,0.16)]">
                <div className="relative overflow-hidden rounded-b-[18px] rounded-t-full">
                  <CoutureMedia
                    src={currentLook.coverImage}
                    alt={currentLook.titleFa}
                    aspectClass="aspect-[3/3.7]"
                    priority
                  />
                  <div className="absolute bottom-4 start-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white/90 px-4 py-1.5 text-xs font-medium text-[#9D174D] shadow-md backdrop-blur-md">
                    <Play className="h-3.5 w-3.5 text-[#BE185D]" />
                    <span>{currentLook.durationLabel}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="text-xs font-medium text-[#9D174D]">
                  {currentLook.categoryLabel} · {currentLook.publishedFa}
                </div>
                <h2 className="mt-2 text-xl font-bold leading-9 text-[#27131D] sm:text-2xl">
                  {currentLook.titleFa}
                </h2>
                <p className="mt-2 text-sm text-[#7E5A6B]">{currentLook.subtitleFa}</p>

                <div className="mt-5 rounded-3xl border border-[#F5DCE5] bg-[#FFF5F8] p-5">
                  <div className="text-xs font-bold text-[#9D174D]">نکته استایلیست مزون</div>
                  <p className="mt-1.5 text-xs leading-7 text-[#7E5A6B]">
                    {currentLook.stylistTip}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="mb-3 text-sm font-bold text-[#27131D]">
                  خرید مستقیم آیتم‌های این استایل
                </h3>
                <div className="space-y-3">
                  {currentLook.productIds.map((pid) => {
                    const product = products.find((p) => p.id === pid);
                    if (!product) return null;
                    const firstColor = product.colors[0] ?? 'عاجی گرم';
                    const swatch = getFabricSwatch(firstColor);
                    return (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 rounded-3xl border border-[#F5DCE5] bg-white p-3 transition hover:border-[#FBCFE8]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="w-14 shrink-0 overflow-hidden rounded-2xl">
                            <CoutureMedia
                              src={product.image}
                              alt={product.titleFa}
                              aspectClass="aspect-[3/4]"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-bold text-[#27131D]">
                              {product.titleFa}
                            </div>
                            <div className="mt-1 flex items-center gap-2">
                              <PriceDisplay priceToman={product.priceToman} size="sm" />
                              <span aria-hidden="true" className="text-[#EBC9BE]">·</span>
                              <span
                                className="h-2.5 w-2.5 rounded-full ring-1 ring-[#D49A89]/60"
                                style={{ backgroundColor: swatch.hex }}
                              />
                              <span className="truncate text-[11px] text-[#7E5A6B]">
                                {firstColor}
                              </span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            addToCart(product.id, product.sizes[0] ?? '۳۸', firstColor)
                          }
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-l from-[#BE185D] to-[#9D174D] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#9D174D]/20 transition hover:brightness-105"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>سفارش</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Looks Archive */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {looks.map((look) => {
          const active = currentLook?.id === look.id;
          return (
            <button
              key={look.id}
              type="button"
              onClick={() => setActiveLookId(look.id)}
              className={`card-pearl card-pearl-hover group overflow-hidden rounded-3xl text-start ${
                active ? 'ring-2 ring-[#9D174D]' : ''
              }`}
            >
              <CoutureMedia
                src={look.coverImage}
                alt={look.titleFa}
                aspectClass="aspect-[4/4.2]"
              />
              <div className="p-4">
                <div className="text-[11px] font-medium text-[#9D174D]">{look.categoryLabel}</div>
                <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-6 text-[#27131D]">
                  {look.titleFa}
                </h3>
                <div className="mt-2 text-[11px] text-[#7E5A6B]">{look.durationLabel}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
