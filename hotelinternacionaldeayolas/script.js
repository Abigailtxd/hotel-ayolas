let slideIndex = 0;


function showSlides() {
    let slides = document.getElementsByClassName("mySlides");
    
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"; // Hide all slides
    }
    
    
    slideIndex++;
    
   
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    

    if (slideIndex - 1 < slides.length && slideIndex - 1 >= 0) {
        slides[slideIndex - 1].style.display = "block"; 
        slides[slideIndex - 1].classList.add("fade");
         
    }
    
    setTimeout(showSlides, 2000);
}

showSlides();

function openNav() {
  document.getElementById("myNav").style.width = "100%";
}

function closeNav() {
  document.getElementById("myNav").style.width = "0%";
}

let currentIndex = 0;

function moveToSlide(index) {
  const slides = document.querySelector('.slides');
  const totalSlides = document.querySelectorAll('.slide').length;

  currentIndex = (index + totalSlides) % totalSlides; 
  const offset = -currentIndex * 50; 
  slides.style.transform = `translateX(${offset}%)`; 
}

const igElement = document.querySelector('.ig');

 document.addEventListener("DOMContentLoaded", () => {
      
        const igElement = document.querySelector('.ig');
        
     
        if (igElement) {
          
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        
                        igElement.style.animationPlayState = 'running';
                        
                        
                        observer.unobserve(igElement);
                    }
                });
            }, {
                threshold: 0.5 
            });

            observer.observe(igElement);
        }
    });



