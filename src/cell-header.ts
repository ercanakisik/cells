import { css } from "lit";
import { customElement } from "lit/decorators.js";
import { CellItem } from "./cell-item";
import { sticky } from "./style";

@customElement("cell-header")
export class CellHeader extends CellItem {
  static readonly styles = [
    ...CellItem.styles,
    sticky,
    css`
      :host {
        top: 0;
        border-top: var(--sl-panel-border-width) solid
          var(--sl-panel-border-color);
        font-weight: var(--sl-font-weight-semibold);
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-header": CellHeader;
  }
}
