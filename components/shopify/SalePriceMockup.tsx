/**
 * Illustration (pure HTML/CSS, no screenshot) of what Tribus Discounts puts on
 * a storefront: a product card with a real sale price and badge, and a cart
 * drawer with a tier progress bar and an applied promo code.
 */
export function SalePriceMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden>
      {/* Product card */}
      <div className="rounded-[var(--radius-xl2)] bg-white p-5 shadow-card ring-1 ring-ink/5">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-teal/25 via-paper to-indigo/20">
          <div className="h-24 w-16 rounded-xl bg-white/90 shadow-card ring-1 ring-ink/5" />
          <div className="-ml-3 mt-8 h-16 w-14 rounded-xl bg-amber/80 shadow-card" />
          <span className="absolute left-3 top-3 rounded-full bg-coral px-3 py-1 text-xs font-bold text-white">
            −30%
          </span>
        </div>
        <p className="mt-4 text-sm font-medium text-ink-soft">Winter Collection</p>
        <p className="font-display text-xl font-bold text-ink">Merino Wool Scarf</p>
        <div className="mt-1 flex items-baseline gap-3">
          <span className="text-lg font-bold text-coral">$41.30</span>
          <span className="text-sm text-ink-soft line-through">$59.00</span>
        </div>
      </div>

      {/* Cart drawer */}
      <div className="relative -mt-2 ml-10 rounded-[var(--radius-xl2)] bg-ink p-5 text-paper shadow-card-hover sm:-mr-8">
        <p className="text-sm font-semibold">Your cart</p>
        <p className="mt-3 text-sm text-paper/80">
          Spend <strong className="text-paper">$18.70</strong> more to get{" "}
          <strong className="text-teal">15% off</strong>
        </p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper/15">
          <div className="h-full w-[69%] rounded-full bg-teal" />
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-paper/10 px-3 py-2 text-sm">
          <span>
            Code <strong className="tracking-wide">WINTER10</strong> applied
          </span>
          <span className="font-semibold text-green">−$4.13</span>
        </div>
        <div className="mt-2 flex items-center justify-between rounded-xl bg-paper/10 px-3 py-2 text-sm">
          <span>Free shipping over $50</span>
          <span className="font-semibold text-amber">Unlocked</span>
        </div>
      </div>
    </div>
  );
}
