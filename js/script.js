document.addEventListener('DOMContentLoaded', function () {

    // SIMULAÇÃO DE ENVIO DO FORMULÁRIO
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('feedback-message');

    // Função pra conferir se o e-mail tá bão mesmo
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault(); // trava o envio padrão

        // reseta avisos e erros
        feedback.classList.add('hidden');
        document.querySelectorAll('.error-field').forEach(el => el.classList.remove('error-field'));

        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const mensagem = document.getElementById('mensagem');
        let isValid = true;

        // bora conferir se o caboco preencheu tudo
        if (nome.value.trim() === '') {
            nome.classList.add('error-field');
            isValid = false;
        }

        if (email.value.trim() === '') {
            email.classList.add('error-field');
            isValid = false;
        }

        if (mensagem.value.trim() === '') {
            mensagem.classList.add('error-field');
            isValid = false;
        }

        // valida o e-mail — aqui não tem jeitinho, tem que ser certo
        if (email.value.trim() !== '' && !isValidEmail(email.value.trim())) {
            email.classList.add('error-field');
            alert('Uai… parece que esse e-mail tá errado, sô. Tenta assim: usuario@gmail.com');
            isValid = false;
        }

        // tudo certim? então bora simular envio
        if (isValid) {
            form.reset();

            feedback.textContent = 'Mensagem enviada com sucesso! Ô trem bão!';
            feedback.style.backgroundColor = '#d4edda';
            feedback.style.color = '#155724';
            feedback.classList.remove('hidden');
        } else {
            feedback.textContent = 'Eita! Preenche tudo direitim aí pra nóis.';
            feedback.style.backgroundColor = '#f8d7da';
            feedback.style.color = '#721c24';
            feedback.classList.remove('hidden');
        }
    });

    // CARRO DU CEU - não tive tem de fazer funfar

    let currentIndexFormacao = 0;

    function moveCarouselFormacao(direction) {

        const track = document.getElementById("track-formacao");
        const cards = document.querySelectorAll(".carousel-card");

        const cardWidth = cards[0].offsetWidth + 30;
        const maxIndex = cards.length - 1;

        // Atualiza índice
        currentIndexFormacao += direction;

        if (currentIndexFormacao < 0) {
            currentIndexFormacao = 0; // Impede voltar antes do início
        }

        if (currentIndexFormacao > maxIndex) {
            currentIndexFormacao = maxIndex; // Impede passar do fim
        }

        // Move o carro ssel
        const offset = currentIndexFormacao * -cardWidth;
        track.style.transform = `translateX(${offset}px)`;
        track.style.transition = "transform 0.4s ease-in-out";
    }


});
