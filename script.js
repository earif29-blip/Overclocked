export function initAboutLink() {
const mainstuff = document.querySelector('.mainstuff');
    const aboutme = document.getElementById('sidebar-about');
        aboutme.addEventListener('click', function(event) {
            event.preventDefault(); 
            
            const slide = document.querySelector('.slide');
            const triangle = document.querySelector('.triangle');
            const triangle2 = document.querySelector('.triangle2');
            slide.style.bottom = '150vh';
            triangle.style.bottom = '300vh';
            triangle2.style.bottom = '150vh';
            setTimeout(() => {
                mainstuff.style.display = 'none';
            }, 400);
            setTimeout(() => {
                window.location.href = "about.html";
            }, 500);

        });
    }