import { LitElement, html, css } from "lit";

export class QuoteCard extends LitElement {
  
  static properties = {
    quote: { type: String },
    author: { type: String }
  };

  constructor() {
    super();
    this.quote = "";
    this.author = "";
  }

  // CSS использует CSS custom properties, чтобы поддерживать light/dark темы
  static styles = css`
    .card {
      padding: 14px;
      border-radius: 10px;
      background: var(--bg);
      color: var(--text);
      border: 1px solid var(--card-border);
      font-family: sans-serif;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: 0 1px 2px rgb(0 0 0 / 0.15);
    }

    .quote {
      font-size: 16px;
      font-weight: 600;
      line-height: 150%;
    }

    .author {
      font-size: 14px;
      opacity: 0.75;
      text-align: right;
    }
  `;

  render() {
    return html`
      <div class="card">
        <div class="quote">"${this.quote}"</div>
        <div class="author">— ${this.author}</div>
      </div>
    `;
  }
}

// Регистрируем Web Component в браузере
customElements.define("quote-card", QuoteCard);
