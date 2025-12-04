import { css } from "lit";

export const base = css`
  :host {
    box-sizing: border-box;
  }
`;

export const sticky = css`
  :host {
    position: sticky;
    background-color: var(--sl-color-neutral-0);
    z-index: calc(var(--sl-z-index-drawer) - 60);
  }
`;
