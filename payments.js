// ===== Trusted Online Payment Hub (PayPal + Stripe Cards/Apple Pay/Google Pay + Store Billing) =====
// PCI-DSS SAQ-A safe: Little Learners NEVER collects, stores, or transmits raw card numbers.
// All payments redirect to verified HTTPS hosted checkout pages on PayPal or Stripe ONLY.
//
// MERCHANT SETUP:
// Paste your real hosted checkout URLs below (or use the "Merchant Setup" drawer in the app):
//  - PayPal: Create Subscription / Buy Now links in https://www.paypal.com/businessmanage/buttons
//  - Stripe: Create Payment Links in https://dashboard.stripe.com/payment-links (auto-enables Cards, Apple Pay, Google Pay, Link)
//  - Mobile Stores: Native iOS/Android builds distributed via App Store / Google Play should use Store IAP.

const TRUSTED_PAYMENT_HOSTS = new Set([
  'www.paypal.com',
  'paypal.com',
  'www.paypal.me',
  'paypal.me',
  'www.sandbox.paypal.com',
  'buy.stripe.com',
  'checkout.stripe.com',
]);

// Replace empty strings with your live HTTPS links per plan ID:
const DEFAULT_PAYMENT_LINKS = {
  'monthly-1':    { stripe: 'https://buy.stripe.com/28E00cdV0fLTh0EdV124001', paypal: 'https://www.paypal.com/ncp/payment/6QY2BDK4XDC9W' }, // $6.99/mo  (1 device)
  'annual-5':     { stripe: 'https://buy.stripe.com/cNifZadV0eHPfWAeZ524002', paypal: 'https://www.paypal.com/ncp/payment/DK5YKANT5VA4Q' }, // $49.99/yr (5 devices)
  'lifetime-1':   { stripe: 'https://buy.stripe.com/4gMdR26sy9nv5hW4kr24003', paypal: 'https://www.paypal.com/ncp/payment/UUD7CASCS48X8' }, // $79.99    (1 device)
  'lifetime-5':   { stripe: 'https://buy.stripe.com/3cI28kaIOczHdOscQX24004', paypal: 'https://www.paypal.com/ncp/payment/27ZRTCAYGXV6G' }, // $119.99   (5 devices)
  'lifetime-100': { stripe: 'https://buy.stripe.com/cNi5kw5oudDL39O3gn24005', paypal: 'https://www.paypal.com/ncp/payment/NM36XVPBSL25Q' }, // $799.99   (100 devices)
};

const PAYMENT_SUPPORT_EMAIL = 'contact@globeskeys.com'; // Support / receipt email for license key delivery

function isTrustedPaymentUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const u = new URL(rawUrl.trim());
    if (u.protocol !== 'https:') return false;
    return TRUSTED_PAYMENT_HOSTS.has(u.hostname.toLowerCase());
  } catch {
    return false;
  }
}

const PaymentHub = {
  configOpen: false,
  lastNotice: '',

  getLinks(planId) {
    const defaults = DEFAULT_PAYMENT_LINKS[planId] || { stripe: '', paypal: '' };
    const saved = (typeof state !== 'undefined' && state && state.paymentLinks && state.paymentLinks[planId]) || {};
    const stripe = (saved.stripe || defaults.stripe || '').trim();
    const paypal = (saved.paypal || defaults.paypal || '').trim();
    return {
      stripe: isTrustedPaymentUrl(stripe) ? stripe : '',
      paypal: isTrustedPaymentUrl(paypal) ? paypal : '',
    };
  },

  supportEmail() {
    if (typeof state !== 'undefined' && state && state.paymentSupportEmail) return String(state.paymentSupportEmail).trim();
    return PAYMENT_SUPPORT_EMAIL;
  },

  isConfigured(planId) {
    const l = this.getLinks(planId);
    return !!(l.stripe || l.paypal);
  },

  makeOrderRef(planId, devId) {
    const seed = `${planId}:${devId}:${new Date().toISOString().slice(0, 10)}`;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'LL-ORD-' + ((h >>> 0).toString(36).toUpperCase().padStart(7, '0'));
  },

  buildCheckoutUrl(provider, plan, devId, orderRef) {
    const links = this.getLinks(plan.id);
    const base = links[provider];
    if (!isTrustedPaymentUrl(base)) return '';
    try {
      const u = new URL(base);
      // Pass non-sensitive order reference & Computer ID for webhook/receipt fulfillment
      if (provider === 'stripe' && u.hostname.toLowerCase() === 'buy.stripe.com') {
        u.searchParams.set('client_reference_id', `${plan.id}_${devId}_${orderRef}`);
      } else if (provider === 'paypal' && (u.hostname.toLowerCase() === 'www.paypal.com' || u.hostname.toLowerCase() === 'www.sandbox.paypal.com')) {
        u.searchParams.set('custom', `${plan.id}|${devId}|${orderRef}`);
      }
      return u.toString();
    } catch {
      return '';
    }
  },

  orderSummaryText(plan, devId, orderRef) {
    return [
      'Little Learners — Order Reference',
      `Order Ref: ${orderRef}`,
      `Plan: ${plan.name} (${plan.id})`,
      `Price: ${plan.price} ${plan.period} | Devices: ${plan.devices}`,
      `Computer ID: ${devId}`,
      'Request: Send my signed LL1. activation key (or 4x5 key) after payment confirmation.',
    ].join('\n');
  },

  openHostedCheckout(provider, planId) {
    const plan = (typeof PRICING_PLANS !== 'undefined' ? PRICING_PLANS : []).find(p => p.id === planId);
    if (!plan) return { ok: false, error: 'Plan not found.' };
    const devId = (typeof License !== 'undefined' ? License.deviceId() : 'DEV-UNKNOWN');
    const orderRef = this.makeOrderRef(plan.id, devId);
    const url = this.buildCheckoutUrl(provider, plan, devId, orderRef);
    if (!url) {
      this.lastNotice = `Live ${provider === 'paypal' ? 'PayPal' : 'Stripe'} link for ${plan.name} is not configured yet. Open “Merchant Setup” below to add your verified https:// checkout URL — no charge was made.`;
      if (typeof render === 'function') render();
      return { ok: false, error: this.lastNotice };
    }
    this.lastNotice = `Opened secure ${provider === 'paypal' ? 'PayPal' : 'Stripe'} checkout in a new tab. Order Ref: ${orderRef}. After completing payment, paste your activation key below!`;
    if (typeof window !== 'undefined' && window.open) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    if (typeof render === 'function') render();
    return { ok: true, url, orderRef };
  },

  saveMerchantLinks(planId, stripeUrl, paypalUrl, email) {
    const s = String(stripeUrl || '').trim();
    const p = String(paypalUrl || '').trim();
    if (s && !isTrustedPaymentUrl(s)) {
      return { ok: false, error: 'Stripe URL must use https:// on buy.stripe.com or checkout.stripe.com.' };
    }
    if (p && !isTrustedPaymentUrl(p)) {
      return { ok: false, error: 'PayPal URL must use https:// on paypal.com, www.paypal.com, paypal.me, or sandbox.paypal.com.' };
    }
    state.paymentLinks = state.paymentLinks || {};
    state.paymentLinks[planId] = { stripe: s, paypal: p };
    if (typeof email === 'string') state.paymentSupportEmail = email.trim();
    if (typeof save === 'function') save();
    this.lastNotice = `Saved verified merchant link(s) for ${planId}.`;
    return { ok: true };
  },

  renderCheckout(plan, devId) {
    if (!plan) return '';
    const orderRef = this.makeOrderRef(plan.id, devId);
    const links = this.getLinks(plan.id);
    const hasStripe = !!links.stripe;
    const hasPayPal = !!links.paypal;
    const email = this.supportEmail();

    return `<div class="card checkout-note pay-hub">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px">
        <h3 style="margin:0">🛒 Secure Checkout — ${esc(plan.name)}</h3>
        <span class="pay-badge ${(hasStripe || hasPayPal) ? 'live' : 'setup'}">${(hasStripe || hasPayPal) ? '🔒 Live Checkout Ready' : '⚙️ Merchant Setup Mode'}</span>
      </div>
      <div class="caption" style="margin:4px 0 10px">
        <b>${esc(plan.price)} ${esc(plan.period)}</b> · ${esc(plan.devices)} · Billing: <b>${esc(plan.billing)}</b> · Order Ref: <code>${esc(orderRef)}</code> · Computer ID: <code>${esc(devId)}</code>
      </div>

      <div class="pay-methods">
        <button type="button" class="pay-btn paypal" data-pay-act="openCheckout" data-provider="paypal" data-plan="${esc(plan.id)}">
          <span class="pay-ico">🅿️</span>
          <span><b>Pay with PayPal</b><small>${hasPayPal ? 'Verified PayPal Checkout / Subscription' : 'Add PayPal link in Merchant Setup'}</small></span>
        </button>
        <button type="button" class="pay-btn stripe" data-pay-act="openCheckout" data-provider="stripe" data-plan="${esc(plan.id)}">
          <span class="pay-ico">💳</span>
          <span><b>Card / Apple Pay / Google Pay</b><small>${hasStripe ? 'Powered by Stripe Checkout (PCI-DSS)' : 'Add Stripe link in Merchant Setup'}</small></span>
        </button>
        <div class="pay-btn store-info">
          <span class="pay-ico">📱</span>
          <span><b>App Store / Google Play</b><small>Use native store IAP on signed mobile releases</small></span>
        </div>
      </div>

      <div class="pay-trust-strip">
        <span>🛡️ Zero card data stored in this app</span>
        <span>🔐 HTTPS verified payment hosts only</span>
        <span>🔑 Unlocks instantly with license key</span>
      </div>

      ${this.lastNotice ? `<div class="pay-notice">${esc(this.lastNotice)}</div>` : ''}

      <div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:8px;margin-top:10px">
        <button type="button" class="btn" id="copy-order-btn" data-order-text="${esc(this.orderSummaryText(plan, devId, orderRef))}">📋 Copy Order Info + Computer ID</button>
        ${email ? `<a class="btn" href="mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Little Learners Order ' + orderRef)}&body=${encodeURIComponent(this.orderSummaryText(plan, devId, orderRef))}">✉️ Email Receipt for Key</a>` : ''}
        <button type="button" class="btn" data-pay-act="toggleSetup">${this.configOpen ? '▲ Hide Merchant Setup' : '⚙️ Configure Merchant Links'}</button>
        <button type="button" class="btn primary" data-act="closeCheckout">Enter Activation Key ↓</button>
      </div>

      ${this.configOpen ? `
        <form id="pay-setup-form" class="pay-setup" data-plan="${esc(plan.id)}">
          <h4 style="margin:0 0 6px">⚙️ Merchant Setup (Owner Only — Trusted HTTPS URLs)</h4>
          <p class="caption" style="margin:0 0 8px">Paste your live hosted links for <b>${esc(plan.name)}</b>. For automated instant key delivery, deploy <code>server/payments-webhook-template.js</code> on Cloudflare Workers or Node.</p>
          <label class="caption">PayPal Business / Subscription URL (<code>https://www.paypal.com/...</code> or <code>https://paypal.me/...</code>)</label>
          <input id="ps-paypal" type="url" class="lic-input" style="width:100%;margin-bottom:8px" placeholder="https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=..." value="${esc(links.paypal)}" />
          <label class="caption">Stripe Payment Link (<code>https://buy.stripe.com/...</code> — enables Cards, Apple Pay &amp; Google Pay)</label>
          <input id="ps-stripe" type="url" class="lic-input" style="width:100%;margin-bottom:8px" placeholder="https://buy.stripe.com/..." value="${esc(links.stripe)}" />
          <label class="caption">Support / Receipt Email (optional)</label>
          <input id="ps-email" type="email" class="lic-input" style="width:100%;margin-bottom:8px" placeholder="support@yourdomain.com" value="${esc(email)}" />
          <div class="row" style="justify-content:flex-start;gap:8px">
            <button type="submit" class="btn primary">Save Verified Links ✅</button>
          </div>
          <div id="ps-msg" class="lic-msg"></div>
        </form>` : ''}
    </div>`;
  },

  bindForms() {
    document.querySelectorAll('[data-pay-act="openCheckout"]').forEach(btn => {
      btn.onclick = () => this.openHostedCheckout(btn.dataset.provider, btn.dataset.plan);
    });
    document.querySelectorAll('[data-pay-act="toggleSetup"]').forEach(btn => {
      btn.onclick = () => { this.configOpen = !this.configOpen; if (typeof render === 'function') render(); };
    });
    const copyOrd = document.getElementById('copy-order-btn');
    if (copyOrd) {
      copyOrd.onclick = () => {
        const txt = copyOrd.dataset.orderText || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => {
            copyOrd.textContent = '✅ Order Info Copied!';
            setTimeout(() => { copyOrd.textContent = '📋 Copy Order Info + Computer ID'; }, 1600);
          });
        }
      };
    }
    const sf = document.getElementById('pay-setup-form');
    if (sf) {
      sf.onsubmit = e => {
        e.preventDefault();
        const res = this.saveMerchantLinks(
          sf.dataset.plan,
          document.getElementById('ps-stripe').value,
          document.getElementById('ps-paypal').value,
          document.getElementById('ps-email').value
        );
        const msg = document.getElementById('ps-msg');
        if (!res.ok) {
          if (msg) { msg.className = 'lic-msg err'; msg.textContent = res.error; }
          return;
        }
        if (typeof render === 'function') render();
      };
    }
  }
};
