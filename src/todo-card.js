import { LitElement, html, css } from "lit";

export class TodoCard extends LitElement {
  static properties = {
    title: { type: String },
    completed: { type: String }
  };

  static styles = css`
    .card {
      padding: 20px 14px;
      border-radius: 6px;
      background: var(--card-bg);
      color: var(--text);
      border-left: 7px solid #e1465b;
      font-family: sans-serif;
      box-shadow:
        4px 7px 2px rgb(0 0 0 / var(--shadow-alpha)), 
        0 0 10px rgba(0 0 0 / var(--dop-shadow-alpha)); 
    }
  `;

  constructor() {
    super();
    this.title = "";
    this.completed = "false";
  }

  render() {

    return html`
      <div
        class="card"
        style="border-left-color: ${this.completed === "true" ? "#4da768" : "#e1465b"}"
      >
        <div>${this.title}</div>
      </div>
    `;
  }
}

customElements.define("todo-card", TodoCard);
