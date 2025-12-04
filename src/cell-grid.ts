import { css, html, LitElement, PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { base } from "./style";

@customElement("cell-grid")
export class CellGrid extends LitElement {
  static readonly styles = [
    base,
    css`
      :host {
        display: grid;
        grid-template-columns: var(--property-columns);
      }
    `,
  ];

  @property({ type: String })
  columns: string = "auto";

  protected render(): unknown {
    return html`<slot></slot>`;
  }

  protected willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);

    if (changedProperties.has("columns")) {
      this.style.setProperty("--property-columns", `${this.columns}`);
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-grid": CellGrid;
  }
}
