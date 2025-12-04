import { css } from "lit";
import {
  customElement,
  property,
  queryAssignedElements,
} from "lit/decorators.js";
import { CellGrid } from "./cell-grid";
import { CellOption } from "./cell-option";
import { scrollOptions } from "./cell-utils";

@customElement("cell-datalist")
export class CellDataList extends CellGrid {
  static readonly styles = [
    ...CellGrid.styles,
    css`
      :host {
        top: 0;
        left: 0;
        width: max-content;
        position: absolute;
        overflow: scroll;
        overscroll-behavior: none;
        z-index: calc(var(--sl-z-index-drawer) - 50);
        background: var(--sl-panel-background-color);
        border: var(--sl-panel-border-width) solid var(--sl-panel-border-color);
        border-radius: var(--sl-border-radius-medium);
        box-shadow: var(--sl-shadow-large);
      }

      :host(:focus) {
        outline: 0;
      }

      :host([hide]) {
        display: none;
      }
    `,
  ];

  @property({ type: Boolean, reflect: true })
  hide?: boolean = true;
  @queryAssignedElements({ selector: "cell-option[selected]" })
  readonly selected!: CellOption[];
  @queryAssignedElements({ selector: "cell-option[active]" })
  protected readonly active!: CellOption[];
  @queryAssignedElements({ selector: "cell-option" })
  protected readonly options!: CellOption[];

  constructor() {
    super();
    this.tabIndex = 0;
    this.addEventListener("keydown", (e) => this.handleKeyDown(e));
  }

  setPosition(x: number, y: number) {
    Object.assign(this.style, {
      top: `${y}px`,
      left: `${x}px`,
    });
  }

  reset() {
    this.active.forEach((option) => (option.active = false));
    this.selected.forEach((option) => (option.selected = false));
  }

  toggle() {
    this.active.forEach((option) => (option.selected = !option.selected));
  }

  handleKeyDown(e: KeyboardEvent): any {
    switch (e.key) {
      case "ArrowDown":
        this.next();
        e.preventDefault();
        e.stopImmediatePropagation();
        break;
      case "ArrowUp":
        this.next(true);
        e.preventDefault();
        e.stopImmediatePropagation();
        break;
      case "Enter":
        this.toggle();
        e.preventDefault();
        e.stopImmediatePropagation();
        break;
      case "Escape":
        this.dispatchEvent(new Event("hide"));
        e.preventDefault();
        e.stopImmediatePropagation();
    }
  }

  protected next(backward = false) {
    const options = this.options;
    let target = this.active[0];
    if (target) {
      target.active = false;
      let index = options.indexOf(target) + (backward ? -1 : 1);
      if (index < 0) {
        index = 0;
      } else if (index > options.length - 1) {
        index = options.length - 1;
      }
      target = options[index];
    } else {
      target = options[0];
    }
    if (target) {
      target.active = true;
      if (target.firstElementChild) {
        target.firstElementChild.scrollIntoView(scrollOptions);
      }
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cell-datalist": CellDataList;
  }
}
