
        // Image Gallery Variables
        let currentImageIndex = 0;
        const totalImages = document.querySelectorAll('.main-image').length;
        const mainImages = document.querySelectorAll('.main-image');
        const thumbnails = document.querySelectorAll('.thumbnail');

        // Update counter display
        document.getElementById('totalImages').textContent = totalImages;

        // Change Image FunctionchangeImage 
        function changeImage(direction) {
            currentImageIndex += direction;
            
            // Loop around
            if (currentImageIndex >= totalImages) {
                currentImageIndex = 0;
            } else if (currentImageIndex < 0) {
                currentImageIndex = totalImages - 1;
            }
            
            updateGallery();
        }

        // Go to specific image
        function goToImage(index) {
            currentImageIndex = index;
            updateGallery();
        }

        // Update gallery display
        function updateGallery() {
            // Update main images
            mainImages.forEach((img, index) => {
                if (index === currentImageIndex) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            });

            // Update thumbnails
            thumbnails.forEach((thumb, index) => {
                if (index === currentImageIndex) {
                    thumb.classList.add('active');
                } else {
                    thumb.classList.remove('active');
                }
            });

            // Update counter
            document.getElementById('currentIndex').textContent = currentImageIndex + 1;
        }

        // Auto slideshow (optional - uncomment to enable)
        /*
        let autoSlideInterval;
        
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                changeImage(1);
            }, 4000);
        }
        
        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }
        
        // Start auto slide on page load
        startAutoSlide();
        
        // Pause on hover
        document.querySelector('.main-image-container').addEventListener('mouseenter', stopAutoSlide);
        document.querySelector('.main-image-container').addEventListener('mouseleave', startAutoSlide);
        */

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                changeImage(-1);
            } else if (e.key === 'ArrowRight') {
                changeImage(1);
            } else if (e.key === 'Escape') {
                closeLightbox();
            }
        });

      

    
      

        // Touch/Swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        document.querySelector('.main-image-container').addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        });

        document.querySelector('.main-image-container').addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - next image
                    changeImage(1);
                } else {
                    // Swipe right - previous image
                    changeImage(-1);
                }
            }
        }

        // Thumbnail hover preview effect
        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.1)';
            });
            
            thumb.addEventListener('mouseleave', function() {
                if (!this.classList.contains('active')) {
                    this.style.transform = 'scale(1)';
                }
            });
        });
        goToImage(0);
    