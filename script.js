        let currentSlide = 0;
        const slides = document.querySelectorAll('.carousel-slide');
        const indicators = document.querySelectorAll('.indicator');
        let autoPlayInterval;
        let isAutoPlaying = true;

        // Mostrar slide específico
        function showSlide(index) {
            // Remover classe ativa de todos os slides
            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(indicator => indicator.classList.remove('active'));

            // Adicionar classe ativa ao slide atual
            slides[index].classList.add('active');
            indicators[index].classList.add('active');
        }

        // Próximo slide
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
            resetAutoPlay();
        }

        // Slide anterior
        function previousSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
            resetAutoPlay();
        }

        // Ir para slide específico
        function goToSlide(index) {
            currentSlide = index;
            showSlide(currentSlide);
            resetAutoPlay();
        }

        // Auto play - muda de slide a cada 5 segundos
        function startAutoPlay() {
            autoPlayInterval = setInterval(() => {
                nextSlide();
            }, 5000); // 5 segundos
        }

        // Parar auto play
        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
            isAutoPlaying = false;
            updateControlButtons();
        }

        // Alternar auto play
        function toggleAutoPlay() {
            if (isAutoPlaying) {
                stopAutoPlay();
            } else {
                isAutoPlaying = true;
                startAutoPlay();
                updateControlButtons();
            }
        }

        // Resetar auto play (útil quando o usuário clica nas setas)
        function resetAutoPlay() {
            if (isAutoPlaying) {
                stopAutoPlay();
                startAutoPlay();
            }
        }

        // Reiniciar carrossel
        function resetCarousel() {
            currentSlide = 0;
            showSlide(currentSlide);
            stopAutoPlay();
            isAutoPlaying = true;
            startAutoPlay();
            updateControlButtons();
        }

        // Atualizar estado dos botões
        function updateControlButtons() {
            const playBtn = document.getElementById('playBtn');
            const pauseBtn = document.getElementById('pauseBtn');

            if (isAutoPlaying) {
                playBtn.classList.add('active');
                pauseBtn.classList.remove('active');
            } else {
                playBtn.classList.remove('active');
                pauseBtn.classList.add('active');
            }
        }

        // Iniciar carrossel automaticamente ao carregar a página
        window.addEventListener('load', () => {
            startAutoPlay();
            updateControlButtons();
        });

        // Pausar auto play quando o mouse entra no carrossel
        const carouselContainer = document.querySelector('.carousel-container');
        carouselContainer.addEventListener('mouseenter', () => {
            if (isAutoPlaying) {
                clearInterval(autoPlayInterval);
            }
        });

        // Retomar auto play quando o mouse sai do carrossel
        carouselContainer.addEventListener('mouseleave', () => {
            if (isAutoPlaying) {
                startAutoPlay();
            }
        });