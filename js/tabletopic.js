class QuestionCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(document.createElement("slot"));
  }

  connectedCallback() {
    if (this._initialized) return;
    this._initialized = true;

    const order = this.getAttribute("order") || "";
    const header = this.getAttribute("header") || "";
    const duration = parseFloat(this.getAttribute("duration")) || 0;
    const description = this.textContent.trim();

    this.setAttribute("role", "button");
    this.setAttribute("tabindex", "0");
    this.setAttribute("aria-label", `${header}: ${description}`);

    $.get("js/templates/questioncard.template.html", (data) => {
      this.innerHTML = data;
      const headerEl = this.querySelector("slot[name='header']");
      const orderEl = this.querySelector(".question-order");
      const textEl = this.querySelector(".card-text");

      if (headerEl) headerEl.textContent = header;
      if (orderEl) orderEl.textContent = order ? `#${order}` : "";
      if (textEl) textEl.textContent = description;
    });

    const emitSelect = () => {
      this.dispatchEvent(
        new CustomEvent("question-select", {
          bubbles: true,
          detail: { order, header, description, duration },
        })
      );
    };

    $(this).on("click", emitSelect);
    $(this).on("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        emitSelect();
      }
    });
  }
}

export { QuestionCard };
