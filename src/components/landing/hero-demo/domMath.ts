export interface RelativeBox {
  left: number;
  top: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
}

export function getRelativeBox(
  el: HTMLElement,
  ancestor: HTMLElement
): RelativeBox {
  let left = 0;
  let top = 0;
  let current: HTMLElement | null = el;

  while (current && current !== ancestor) {
    left += current.offsetLeft;
    top += current.offsetTop;
    const parent = current.offsetParent as HTMLElement | null;
    if (parent && parent !== ancestor) {
      left += parent.clientLeft - parent.scrollLeft;
      top += parent.clientTop - parent.scrollTop;
    }
    current = parent;
  }

  const width = el.offsetWidth;
  const height = el.offsetHeight;
  return {
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
  };
}
