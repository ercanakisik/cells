import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { base } from "./style";

@customElement("cell-group")
export class CellGroup extends LitElement {
  static readonly styles = [
    base,
    css`
      :host {
        display: contents;
      }
    `,
  ];

  protected render(): unknown {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-group": CellGroup;
  }
}
