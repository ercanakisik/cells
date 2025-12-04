import { css, PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { CellSection } from "./cell-section";

@customElement("cell-item")
export class CellItem extends CellSection {
  static readonly styles = [
    ...CellSection.styles,
    css`
      :host {
        padding: var(--sl-spacing-x-small);
        border-bottom: var(--sl-panel-border-width) solid
          var(--sl-panel-border-color);
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
        min-height: calc(
          1rem * var(--sl-line-height-normal) + 2 * var(--sl-spacing-x-small) +
            var(--sl-panel-border-width)
        );
      }

      :host([truncate]) {
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
      }
    `,
  ];

  @property({ type: Boolean })
  truncate?: boolean;
  @property({ type: Number })
  span?: number;

  protected willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);

    if (changedProperties.has("span")) {
      if (this.span) {
        this.style.setProperty("grid-column-end", `span ${this.span}`);
      } else {
        this.style.removeProperty("grid-column-end");
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-item": CellItem;
  }
}
