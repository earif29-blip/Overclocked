export function initSidebarTransitions() {
    const mainstuff = document.querySelector('.mainstuff');
    const slide = document.querySelector('.slide');
    const triangle = document.querySelector('.triangle');
    const triangle2 = document.querySelector('.triangle2');

    document.querySelectorAll('.sidebar a').forEach((link) => {
        link.addEventListener('click', (event) => {
            if (new URL(link.href).pathname === window.location.pathname) {
                return;
            }
            event.preventDefault();
            slide.style.bottom = '150vh';
            triangle.style.bottom = '300vh';
            triangle2.style.bottom = '150vh';
            setTimeout(() => {
                mainstuff.style.display = 'none';
            }, 300);
            setTimeout(() => {
                window.location.href = link.href;
            }, 600);
        });
    });
}