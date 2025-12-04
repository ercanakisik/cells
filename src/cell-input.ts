import { css, html, PropertyValues } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { when } from "lit/directives/when.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { styleMap } from "lit/directives/style-map.js";
import { CellItem } from "./cell-item";
import { currentTarget, focusOptions } from "./cell-utils";

@customElement("cell-input")
export class CellInput extends CellItem {
  static readonly styles = [
    ...CellItem.styles,
    css`
      :host([focused]) {
        padding: 0;
        outline: 0;
        caret-color: var(--sl-color-neutral-1000);
        background-color: var(--sl-input-filled-background-color-focus);
        border-bottom: var(--sl-panel-border-width) solid
          var(--sl-input-border-color-focus);
        box-shadow: 0 4px 1px -1px var(--sl-input-focus-ring-color);
      }

      :host([readonly]) {
        padding: var(--sl-spacing-x-small);
      }

      ::slotted(*) {
        --sl-input-height-medium: 2.2rem;
      }

      .mirror {
        position: absolute;
        padding: var(--sl-spacing-x-small);
        opacity: 0;
        z-index: -1;
      }

      .input,
      .input:focus {
        border: 0;
        margin: 0;
        outline: 0;
        display: inline;
        flex-grow: 1;
        box-sizing: inherit;
        font-family: inherit;
        font-style: inherit;
        font-size: inherit;
        font-weight: inherit;
        background-color: inherit;
        min-width: unset;
        min-height: unset;
        -webkit-appearance: none;
        -moz-appearance: none;
        appearance: none;
        padding: var(--sl-spacing-x-small);
      }

      :host([justify="end"]) > .input {
        text-align: right;
      }

      .input::-webkit-date-and-time-value {
        text-align: left;
        font: inherit;
      }

      .input::-webkit-datetime-edit-text {
        font-weight: lighter;
        font: inherit;
      }

      .input[type="date"]::-webkit-inner-spin-button,
      .input[type="date"]::-webkit-calendar-picker-indicator {
        display: none;
        -webkit-appearance: none;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true })
  focused?: boolean;
  @property({ type: String })
  type: "text" | "date" | "datetime-local" = "text";
  @property({ type: String })
  value: string = "";
  @property({ type: Boolean })
  readonly?: boolean;
  @property({ type: Boolean })
  auto?: boolean;
  @state()
  protected mirrorWidth = 0;
  @query(".mirror")
  protected readonly mirror?: HTMLElement;
  @query(".input")
  protected readonly input?: HTMLInputElement;

  protected oldIndex = -1;

  get selectionStart() {
    return this.input?.selectionStart || null;
  }

  get selectionEnd() {
    return this.input?.selectionEnd || null;
  }

  constructor() {
    super();
    this.tabIndex = 0;
    this.addEventListener("focus", (e) => this.handleFocus(e));
    this.addEventListener("blur", (e) => this.handleBlur(e));
    this.addEventListener("keydown", (e) => this.handleKeyDown(e));
  }

  canLeave(backwards = false) {
    const end = this.selectionEnd;
    const start = this.selectionStart;
    return (
      end == null ||
      start === null ||
      (backwards && end === 0) ||
      (!backwards && start === this.value.length)
    );
  }

  protected handleKeyDown(_e: KeyboardEvent): void {}

  protected handleFocus(_e: FocusEvent) {
    this.focused = true;
  }

  protected handleBlur(_e: FocusEvent) {
    this.focused = false;
  }

  protected adjustWidth() {
    if (this.auto) {
      this.mirrorWidth = this.mirror?.offsetWidth || 0;
    }
  }

  protected renderFocused() {
    return html`<slot name="value"></slot
      ><input
        .type="${this.type}"
        .value="${this.value}"
        class="input"
        autocomplete="off"
        size="1"
        inputmode="${ifDefined(this.inputMode)}"
        style=${styleMap({ minWidth: this.mirrorWidth + "px" })}
        @input="${(e: Event) => {
          this.value = currentTarget<CellInput>(e).value;
        }}"
        @change="${() => {
          this.dispatchEvent(new Event("change"));
        }}"
        @keyup="${() => {
          this.adjustWidth();
        }}"
        @keydown="${(e: KeyboardEvent) => {
          if (e.key === "Tab" && e.shiftKey) {
            this.oldIndex = this.tabIndex;
            this.tabIndex = -1;
          }
        }}"
        @focus="${() => {
          this.adjustWidth();
        }}"
        @blur="${() => {
          if (this.oldIndex !== -1) {
            this.tabIndex = this.oldIndex;
            this.oldIndex = -1;
          }
          this.mirrorWidth = 0;
        }}"
      />${when(
        this.auto,
        () => html`<span class="mirror">${this.value}</span>`
      )}`;
  }

  protected render(): unknown {
    return html`${when(
      this.focused && !this.readonly,
      () => this.renderFocused(),
      () => html`<slot>${this.value}</slot>`
    )}`;
  }

  protected updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (changedProperties.has("focused")) {
      if (this.focused && !this.readonly) {
        this.input?.focus(focusOptions);
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-input": CellInput;
  }
}
