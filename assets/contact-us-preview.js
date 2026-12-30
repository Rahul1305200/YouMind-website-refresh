// Preview only, not for WordPress: this form sends nothing. It shows the thank-you text that the live form shows after a real send.
document.querySelector('[data-preview-form]').addEventListener('submit', function (e) { e.preventDefault(); this.reset(); this.classList.add('sent'); });
document.querySelector('[data-preview-form]').addEventListener('input', function () { this.classList.remove('sent'); });
