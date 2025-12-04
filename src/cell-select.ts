import { css, PropertyValues } from "lit";
import { customElement, property } from "lit/decorators.js";
import { CellInput } from "./cell-input";
import { CellDataList } from "./cell-datalist";
import {
  computePosition,
  autoUpdate,
  flip,
  size,
  offset,
  SizeOptions,
} from "@floating-ui/dom";
import { CellOption } from "./cell-option";

@customElement("cell-select")
export class CellSelect extends CellInput {
  static readonly styles = [...CellInput.styles, css``];

  @property({ type: String })
  list?: string;
  @property({ type: String })
  placement:
    | "top"
    | "top-start"
    | "top-end"
    | "right"
    | "right-start"
    | "right-end"
    | "bottom"
    | "bottom-start"
    | "bottom-end"
    | "left"
    | "left-start"
    | "left-end" = "bottom-start";
  @property({ type: Boolean })
  stretch?: boolean;

  get selected(): CellOption[] {
    return this.datalist ? this.datalist.selected : [];
  }

  protected datalist?: CellDataList | null;
  protected dispose?: Function | null;

  protected readonly sizeOptions: SizeOptions = {
    apply: ({ availableWidth, availableHeight, elements }) => {
      Object.assign(elements.floating.style, {
        maxWidth: `${Math.max(192, availableWidth - 16)}px`,
        maxHeight: `${Math.max(192, availableHeight - 16)}px`,
      });
    },
  };

  protected readonly handleListPosition = () => {
    if (this.datalist) {
      if (this.stretch) {
        this.datalist.style.setProperty(
          "min-width",
          `${this.offsetWidth - 2}px`
        );
      }
      computePosition(this, this.datalist, {
        placement: this.placement,
        strategy: "absolute",
        middleware: [offset(4), flip(), size(this.sizeOptions)],
      }).then(({ x, y }) => {
        if (this.datalist) {
          this.datalist.setPosition(x, y);
          this.datalist.hide = false;
        }
      });
    }
  };

  protected readonly handleLisHide = () => {
    this.hide(true);
  };

  protected readonly handleListSelection = () => {
    this.dispatchEvent(new Event("selection"));
  };

  protected readonly handleElementBlur = (e: FocusEvent) => {
    const target = e.relatedTarget as HTMLElement | null;
    if (target === this) {
      return;
    }
    let element = target;
    while (element) {
      if (element === this.datalist) {
        target!.addEventListener("blur", this.handleElementBlur, {
          once: true,
        });
        return;
      }
      element = element.parentElement;
    }
    this.hide();
  };

  show() {
    if (this.datalist && !this.dispose) {
      this.datalist.addEventListener("hide", this.handleLisHide);
      this.datalist.addEventListener("selection", this.handleListSelection);
      this.dispose = autoUpdate(this, this.datalist, this.handleListPosition);
    }
  }

  hide(focused = false) {
    if (this.datalist && this.dispose) {
      this.datalist.removeEventListener("hide", this.handleLisHide);
      this.datalist.removeEventListener("selection", this.handleListSelection);
      this.dispose();
      this.dispose = null;
      this.datalist.hide = true;
      this.focused = focused;
      this.dispatchEvent(new Event("hide"));
    }
  }

  reset() {
    if (this.datalist) {
      this.datalist.reset();
    }
  }

  protected handleBlur(e: FocusEvent): void {
    if (this.dispose) {
      this.handleElementBlur(e);
    } else {
      super.handleBlur(e);
    }
  }

  protected handleKeyDown(e: KeyboardEvent): void {
    if (this.datalist && this.dispose) {
      this.datalist.handleKeyDown(e);
    } else {
      super.handleKeyDown(e);
    }
  }

  protected willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);

    if (changedProperties.has("list")) {
      if (this.list) {
        const root = this.getRootNode() as Element;
        this.datalist = root.querySelector(`#${this.list}`);
      } else {
        this.datalist = undefined;
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-select": CellSelect;
  }
}
