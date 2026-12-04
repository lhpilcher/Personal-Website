// Typing animation for the home page. Cycles through phrases in any
// element marked with data-typing (phrases are separated by "|").
class TypingEffect {
  constructor(element, phrases, options = {}) {
    this.element = element;
    this.phrases = phrases;
    this.index = 0;
    this.text = "";
    this.deleting = false;
    this.typingSpeed = options.typingSpeed || 80;
    this.deletingSpeed = options.deletingSpeed || 40;
    this.pauseAfterTyping = options.pauseAfterTyping || 2500;
    this.pauseAfterDeleting = options.pauseAfterDeleting || 500;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    this.element.textContent = "";
    this.textEl = document.createElement("span");
    this.textEl.className = "typing-text";
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    cursor.setAttribute("aria-hidden", "true");
    this.element.append(this.textEl, cursor);
    this.tick();
  }

  tick() {
    const phrase = this.phrases[this.index];

    // Reduced motion: swap whole phrases instead of typing letters.
    if (this.reducedMotion) {
      this.textEl.textContent = phrase;
      this.index = (this.index + 1) % this.phrases.length;
      setTimeout(() => this.tick(), this.pauseAfterTyping);
      return;
    }

    this.text = this.deleting
      ? phrase.substring(0, this.text.length - 1)
      : phrase.substring(0, this.text.length + 1);
    this.textEl.textContent = this.text;

    let delay = this.deleting ? this.deletingSpeed : this.typingSpeed;
    if (!this.deleting && this.text === phrase) {
      delay = this.pauseAfterTyping;
      this.deleting = true;
    } else if (this.deleting && this.text === "") {
      this.deleting = false;
      this.index = (this.index + 1) % this.phrases.length;
      delay = this.pauseAfterDeleting;
    }
    setTimeout(() => this.tick(), delay);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-typing]").forEach((el) => {
    const phrases = el.dataset.typing.split("|").map((p) => p.trim()).filter(Boolean);
    if (phrases.length) new TypingEffect(el, phrases);
  });
});
