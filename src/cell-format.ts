import { html, LitElement, PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { base } from "./style";
import { format } from "./decimal";

@customElement("cell-format")
export class CellFormat extends LitElement {
  static readonly styles = [base];

  @property({ type: String })
  lang: string = "";
  @property({ type: String })
  value: string = "";
  @property({ type: Number })
  scale: number = 2;
  @property({ type: String })
  notation: "standard" | "compact" = "standard";

  protected _format?: Intl.NumberFormat;

  protected get locale() {
    return this.lang || document.documentElement.lang || undefined;
  }

  protected get format() {
    if (!this._format) {
      this._format = Intl.NumberFormat(this.locale, {
        useGrouping: true,
        notation: this.notation,
        minimumFractionDigits: this.scale,
        maximumFractionDigits: this.scale,
      });
    }
    return this._format;
  }

  protected render(): unknown {
    return html`${format(this.value, this.format)}`;
  }

  protected willUpdate(changedProperties: PropertyValues): void {
    if (
      changedProperties.has("notation") ||
      changedProperties.has("scale") ||
      changedProperties.has("lang")
    ) {
      this._format = undefined;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-format": CellFormat;
  }
}
