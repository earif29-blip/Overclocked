export function initSidebarTransitions() {
    const mainstuff = document.querySelector('.mainstuff');
    const slide = document.querySelector('.slide');
    const triangle = document.querySelector('.triangle');
    const triangle2 = document.querySelector('.triangle2');
    let transitioning = false;

    document.querySelectorAll('.sidebar a').forEach((link) => {
        link.addEventListener('click', async (event) => {
            if (new URL(link.href).pathname === window.location.pathname) {
                return;
            }
            event.preventDefault();
            if (transitioning) {
                return;
            }
            transitioning = true;

            const transitions = [slide, triangle, triangle2].map((shape) => new Promise((resolve) => {
                shape.addEventListener('transitionend', function onTransitionEnd(transitionEvent) {
                    if (transitionEvent.propertyName !== 'bottom') {
                        return;
                    }
                    shape.removeEventListener('transitionend', onTransitionEnd);
                    resolve();
                });
            }));

            slide.style.bottom = '150vh';
            triangle.style.bottom = '300vh';
            triangle2.style.bottom = '150vh';

            await Promise.all(transitions);
            mainstuff.style.display = 'none';
            window.location.href = link.href;
        });
    });
}