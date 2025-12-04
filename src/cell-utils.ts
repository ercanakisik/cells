export const scrollOptions: ScrollIntoViewOptions = {
  block: "nearest",
  inline: "nearest",
};

export const focusOptions: FocusOptions = {
  preventScroll: true,
};

export function sleep(delay: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timeout = setTimeout(resolve, delay);
    signal?.addEventListener(
      "abort",
      (e) => {
        clearTimeout(timeout);
        reject(new Error(e.type));
      },
      { once: true }
    );
  });
}

export function debounce<T extends Function>(cb: T, delay = 200) {
  let timeout = 0;
  let callable = (...args: any) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => cb(...args), delay);
  };
  return <T>(<any>callable);
}

export function nextX(
  current: Element | null | undefined,
  backwards = false,
  skip = 1
) {
  let index = 0;
  while (current) {
    if (index >= skip && (current as HTMLElement).tabIndex >= 0) {
      break;
    }
    index++;
    current = backwards
      ? current.previousElementSibling
      : current.nextElementSibling;
  }
  return current;
}

export function nextY(
  current: Element | null | undefined,
  backwards = false,
  index = -1
) {
  if (current) {
    const parent = backwards
      ? current.parentElement?.previousElementSibling
      : current.parentElement?.nextElementSibling;
    if (parent) {
      const max = parent.children.length - 1;
      if (index === -1) {
        index = backwards ? max : 0;
      }
      if (index >= 0 && index <= max) {
        return nextX(
          backwards ? parent.lastElementChild : parent.firstElementChild,
          backwards,
          backwards ? max - index : index
        );
      }
    }
  }
  return null;
}

export function indexOf(element: Element | null | undefined) {
  const children = element?.parentElement?.children;
  if (children) {
    for (let index = 0; index < children.length; index++) {
      if (children.item(index) === element) {
        return index;
      }
    }
  }
  return -1;
}

export function currentTarget<T extends EventTarget = Element>(e: Event): T {
  return e.currentTarget as T;
}
