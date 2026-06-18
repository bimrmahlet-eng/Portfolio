       
       document.getElementById('contact-form')
        .addEventListener("submit", function(e){
        e.preventDefault();
        alert("thanks for your message")
        this.reset();
});

window.addEventListener('DOMContentLoaded', () => {
  const homeContent = document.querySelector('.homee-content');
  homeContent.style.opacity = 0;
  homeContent.style.transition = 'opacity 1.5s ease';
  
  requestAnimationFrame(() => {
    homeContent.style.opacity = 1;
  });

  
});

       document.addEventListener('DOMContentLoaded', function() {
            const typingText = document.getElementById('typing-text');
            const text = "HELLO ...";
            let index = 0;
            
            function type() {
                if (index < text.length) {
                    typingText.innerHTML = text.substring(0, index + 1) + '<b>|</b>';
                    index++;
                    setTimeout(type, 100);
                } else {
                    typingText.innerHTML = text;
                }
            }
            
            setTimeout(type, 500);
            
            const profession = document.querySelector('.profession');
            const professions = ['Future Full-stack Developer', 'Future Programmer', 'Problem Solver', 'Creative Thinker'];
            let profIndex = 0;
            
            function changeProfession() {
                profession.style.opacity = 0;
                setTimeout(() => {
                    profession.textContent = professions[profIndex];
                    profession.style.opacity = 1;
                    profIndex = (profIndex + 1) % professions.length;
                }, 500);
            }
        
            setInterval(changeProfession, 3000);
            
            const scrollToTopBtn = document.querySelector('.scroll-to-top');
            
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    scrollToTopBtn.classList.add('visible');
                } else {
                    scrollToTopBtn.classList.remove('visible');
                }
            });
            
            scrollToTopBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
          
            const hamburger = document.querySelector('.hamburger');
            const navLinks = document.querySelector('.nav-links');
            
            hamburger.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                hamburger.classList.toggle('active');
            });
            

            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    }
                });
            });
            
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const floatingElements = document.querySelectorAll('.floating-element');
                
                floatingElements.forEach((element, index) => {
                    const speed = 0.5 + (index * 0.1);
                    element.style.transform = `translateY(${scrolled * speed}px)`;
                });
            });
        });


           document.addEventListener('DOMContentLoaded', function() {

    const categoryBtns = document.querySelectorAll('.category-btn');
    const projectCards = document.querySelectorAll('.project-card');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';

                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });


    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();
});
        document.addEventListener('DOMContentLoaded', function() {
            const hamburger = document.querySelector('.hamburger');
            const navLinks = document.querySelector('.nav-links');
            
            hamburger.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                hamburger.classList.toggle('active');
            });

            const animateOnScroll = () => {
                const contactItems = document.querySelectorAll('.contact-item');
                contactItems.forEach(item => {
                    const itemTop = item.getBoundingClientRect().top;
                    const itemVisible = 150;
                    if (itemTop < window.innerHeight - itemVisible) {
                        item.style.opacity = "1";
                        item.style.transform = "translateX(0)";
                    }
                });
            };

            document.querySelectorAll('.contact-item').forEach(item => {
                item.style.opacity = "0";
                item.style.transform = "translateX(-20px)";
                item.style.transition = "opacity 0.6s ease, transform 0.6s ease";
            });
            window.addEventListener('scroll', animateOnScroll);
            animateOnScroll(); 
        });


document.getElementById('contact-form')
.addEventListener("submit", function(e){
    e.preventDefault();
    alert("thanks for your message")
    this.reset();
});
