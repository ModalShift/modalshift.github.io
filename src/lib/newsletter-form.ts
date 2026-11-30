interface NewsletterResult { err: Record<string, unknown> | unknown[]; redir?: string; }
interface AltchaWidget extends HTMLElement { getState?: () => string; reset?: () => void; }
interface NewsletterMessages { networkError: string; captchaError: string; unavailable: string; sending: string; }

let requestNumber = 0;
const initializedForms = new WeakSet<HTMLFormElement>();

/** Call the same JSONP endpoint as Infomaniak's embed, without replacing the site's interface. */
function requestSubscription(endpoint: string, fields: FormData): Promise<NewsletterResult> {
  return new Promise((resolve, reject) => {
    const callback = `modalshiftNewsletter_${Date.now()}_${++requestNumber}`;
    const callbacks = window as unknown as Record<string, unknown>;
    const url = new URL(endpoint);
    fields.forEach((value, name) => { if (typeof value === 'string') url.searchParams.append(name, value); });
    url.searchParams.set('callback', callback);
    url.searchParams.set('_', String(Date.now()));
    const script = document.createElement('script');
    const cleanup = () => {
      clearTimeout(timeout);
      script.remove();
      // A late response after a timeout must not run a deleted global callback.
      callbacks[callback] = () => undefined;
      window.setTimeout(() => { delete callbacks[callback]; }, 60000);
    };
    const fail = () => { cleanup(); reject(new Error('Newsletter request failed.')); };
    const timeout = window.setTimeout(fail, 20000);
    callbacks[callback] = (result: NewsletterResult) => {
      cleanup();
      if (!result || typeof result !== 'object' || !result.err || typeof result.err !== 'object') {
        reject(new Error('Unexpected newsletter response.'));
      } else resolve(result);
    };
    script.async = true;
    script.src = url.href;
    script.onerror = fail;
    document.head.appendChild(script);
  });
}

/** Preserve native email validation and CAPTCHA checks, then show localized results without a page reload. */
export function initializeNewsletterForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-newsletter-provider="infomaniak"]').forEach((form) => {
    if (initializedForms.has(form)) return;
    initializedForms.add(form);
    const fields = form.querySelector<HTMLFieldSetElement>('[data-newsletter-fields]')!;
    const email = form.querySelector<HTMLInputElement>('[data-newsletter-email]')!;
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const buttonLabel = button.querySelector<HTMLElement>('[data-newsletter-button-label]')!;
    const originalLabel = buttonLabel.textContent;
    const error = form.querySelector<HTMLElement>('[data-newsletter-error]')!;
    const success = form.querySelector<HTMLElement>('[data-newsletter-success]')!;
    const widget = form.querySelector<AltchaWidget>('altcha-widget')!;
    const messages: NewsletterMessages = JSON.parse(form.dataset.newsletterMessages!);
    let pending = false;
    const clearError = () => { error.hidden = true; error.textContent = ''; email.removeAttribute('aria-invalid'); };
    const showError = (message: string, invalidEmail = false) => {
      error.textContent = message;
      error.hidden = false;
      if (invalidEmail) { email.setAttribute('aria-invalid', 'true'); email.focus(); }
    };
    form.addEventListener('submit', async (event) => {
      // The floating ALTCHA widget intercepts unverified submissions in the capture phase.
      if (event.defaultPrevented) return;
      event.preventDefault();
      if (pending) return;
      clearError();
      if (!form.reportValidity()) return;
      if (widget.getState?.() !== 'verified') {
        showError(typeof widget.getState === 'function' ? messages.captchaError : messages.unavailable);
        return;
      }
      const payload = new FormData(form);
      if (!payload.get('altcha')) { showError(messages.captchaError); return; }
      pending = true;
      fields.disabled = true;
      buttonLabel.textContent = messages.sending;
      form.setAttribute('aria-busy', 'true');
      try {
        const result = await requestSubscription(form.action, payload);
        const entries = Object.entries(result.err);
        if (entries.length) {
          fields.disabled = false;
          const captchaFailure = entries.some(([, message]) => message === 'altcha');
          if (captchaFailure) {
            widget.reset?.();
            showError(messages.captchaError);
          } else {
            const message = entries.map(([, value]) => typeof value === 'string' ? value : '').filter(Boolean).join(' ');
            showError(message || messages.networkError, entries.some(([field]) => field === '1'));
          }
        } else {
          // Keep confirmation on this page, including when Infomaniak returns a hosted-template redirect.
          fields.hidden = true;
          success.hidden = false;
          success.focus();
        }
      } catch {
        showError(messages.networkError);
      } finally {
        pending = false;
        fields.disabled = false;
        buttonLabel.textContent = originalLabel;
        form.removeAttribute('aria-busy');
      }
    });
  });
}
