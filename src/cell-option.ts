import { css, html, LitElement, PropertyValues } from "lit";
import {
  customElement,
  property,
  queryAssignedElements,
} from "lit/decorators.js";
import { base } from "./style";

@customElement("cell-option")
export class CellOption extends LitElement {
  static readonly styles = [
    base,
    css`
      :host {
        display: contents;
        line-height: var(--sl-line-height-dense);
      }

      ::slotted(*) {
        cursor: pointer;
        border-bottom: 0;
      }

      ::slotted(*:first-child)::before,
      ::slotted(*:last-child)::after {
        content: "";
        display: inline-block;
        width: 1.25rem;
      }

      :host(:hover) ::slotted(*) {
        background-color: var(--sl-color-neutral-100);
        color: var(--sl-color-neutral-1000);
      }

      :host([active]) ::slotted(*) {
        background-color: var(--sl-color-primary-600);
        color: var(--sl-color-neutral-0);
      }

      :host([selected]) ::slotted(*:first-child)::before {
        content: "✓";
        display: inline-block;
        width: 1rem;
        margin-right: 0.25rem;
      }
    `,
  ];

  @property({ type: String })
  value: string = "";
  @property({ type: Boolean, reflect: true })
  active?: boolean;
  @property({ type: Boolean, reflect: true })
  selected?: boolean;
  @property({ type: Number })
  span?: number;
  @queryAssignedElements()
  protected readonly items!: HTMLElement[];

  get label() {
    return this.textContent || "";
  }

  get labels() {
    return this.items.map((item) => item.textContent || "");
  }

  constructor() {
    super();
    this.addEventListener("click", () => (this.selected = !this.selected));
  }

  protected render(): unknown {
    return html`<slot></slot>`;
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (changedProperties.has("selected")) {
      this.dispatchEvent(new Event("selection", { bubbles: true }));
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-option": CellOption;
  }
}
