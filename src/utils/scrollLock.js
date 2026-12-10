// Reference-counted page scroll lock. The case-study modal and the image viewer can both be open at once;
// the page only unlocks when the LAST one releases it, no matter in which order they close.
let count = 0;
let saved = "";

export function lockScroll() {
  if (count++ === 0) { saved = document.body.style.overflow; document.body.style.overflow = "hidden"; }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--count === 0) document.body.style.overflow = saved;
  };
}
