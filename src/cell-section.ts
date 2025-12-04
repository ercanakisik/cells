import { css, html, LitElement, PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { base } from "./style";

@customElement("cell-section")
export class CellSection extends LitElement {
  static readonly styles = [
    base,
    css`
      :host {
        display: flex;
        flex: var(--property-flex);
      }

      :host([flow="row"]) {
        flex-direction: row;
      }

      :host([flow]),
      :host([flow="column"]) {
        flex-direction: column;
      }

      :host([wrap]),
      :host([wrap="wrap"]) {
        flex-wrap: wrap;
      }

      :host([gap]) {
        gap: var(--sl-spacing-2x-small);
      }

      :host([justify="start"]) {
        justify-content: flex-start;
      }

      :host([justify="center"]) {
        justify-content: center;
      }

      :host([justify="end"]) {
        justify-content: flex-end;
      }

      :host([align="start"]) {
        align-items: flex-start;
      }

      :host([align="center"]) {
        align-items: center;
      }

      :host([align="end"]) {
        align-items: flex-end;
      }
    `,
  ];

  @property({ type: String })
  grow: string = "0";
  @property({ type: String })
  shrink: string = "1";
  @property({ type: String })
  basis: "auto" | "content" | "max-content" | "min-content" | "fit-content" =
    "auto";
  @property({ type: String })
  flow?: true | "row" | "column";
  @property({ type: String })
  wrap?: true | "wrap" | "wrap-reverse" | "nowrap";
  @property({ type: Boolean })
  gap?: boolean;
  @property({ type: String })
  justify?: "start" | "center" | "end";
  @property({ type: String })
  align?: "start" | "center" | "end";

  protected render(): unknown {
    return html`<slot></slot>`;
  }

  protected willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);

    if (
      changedProperties.has("grow") ||
      changedProperties.has("shrink") ||
      changedProperties.has("basis")
    ) {
      this.style.setProperty(
        "--property-flex",
        `${this.grow} ${this.shrink} ${this.basis}`
      );
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-section": CellSection;
  }
}
