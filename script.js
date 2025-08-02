function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  const menuIcon = document.getElementById('menuToggleIcon');

  navLinks.classList.toggle('open');

  // Toggle icon between bars and times
  if (navLinks.classList.contains('open')) {
    menuIcon.classList.remove('fa-bars');
    menuIcon.classList.add('fa-times');
  } else {
    menuIcon.classList.remove('fa-times');
    menuIcon.classList.add('fa-bars');
  }
}



    const buttons = document.querySelectorAll('.accordion-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.parentElement.nextElementSibling;
            const icon = btn.querySelector('.icon');

            const isOpen = btn.classList.contains('active');

            // Close all others
            buttons.forEach(b => {
                b.classList.remove('active');
                b.querySelector('.icon').textContent = '+';
                b.parentElement.nextElementSibling.style.maxHeight = null;
                b.parentElement.nextElementSibling.style.paddingBottom = "0";
            });

            if (!isOpen) {
                btn.classList.add('active');
                icon.textContent = '_';
                content.style.maxHeight = content.scrollHeight + 'px';
                content.style.paddingBottom = "1rem";
            }
        });
    });


    
    document.addEventListener("DOMContentLoaded", function () {
      const toggles = document.querySelectorAll(".toggle-btn");
    
      toggles.forEach((btn) => {
        btn.addEventListener("click", () => {
          const cardContent = btn.closest(".flip-card-back").querySelector(".card-content");
          cardContent.classList.toggle("show");
          btn.classList.toggle("open");
        });
      });
    });
    





    function toggleMenu() {
      document.getElementById("sideMenu").classList.toggle("open");
    }

  

