/** Démarre les animations SMIL (begin="indefinite") contenues dans un fragment qui s'affiche. */
export function playSmil(el: Element | null | undefined) {
  el?.querySelectorAll('animateMotion, animate, animateTransform').forEach((a) => {
    const anim = a as SVGAnimationElement;
    if (anim.getAttribute('begin') === 'indefinite') anim.beginElement();
  });
}
