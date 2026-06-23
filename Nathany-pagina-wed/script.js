/* ==========================================================================
   1. SISTEMA DE CURTIDAS (LIKE BUTTON)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const posts = document.querySelectorAll('.post');

    posts.forEach((post, index) => {
        // Cria a estrutura do botão de curtir dinamicamente
        const likeContainer = document.createElement('div');
        likeContainer.style.marginTop = '15px';
        likeContainer.style.display = 'flex';
        likeContainer.style.alignItems = 'center';
        likeContainer.style.gap = '8px';

        const likeBtn = document.createElement('button');
        likeBtn.innerHTML = '❤️ Curtir';
        likeBtn.style.background = 'none';
        likeBtn.style.border = '1px solid #ff6b81';
        likeBtn.style.color = '#ff6b81';
        likeBtn.style.padding = '5px 12px';
        likeBtn.style.borderRadius = '20px';
        likeBtn.style.cursor = 'pointer';
        likeBtn.style.transition = 'all 0.3s ease';
        likeBtn.style.fontWeight = '600';

        // Recupera curtidas salvas no navegador (LocalStorage) ou começa com um número aleatório
        let count = localStorage.getItem(`post_likes_${index}`) || Math.floor(Math.random() * 50) + 10;
        
        const likeCounter = document.createElement('span');
        likeCounter.innerText = `${count} dorameiros curtiram`;
        likeCounter.style.fontSize = '0.9rem';
        likeCounter.style.color = '#666';

        likeContainer.appendChild(likeBtn);
        likeContainer.appendChild(likeCounter);
        
        // Insere o botão antes do botão "Continuar Lendo"
        const readMoreBtn = post.querySelector('.btn-read-more');
        post.insertBefore(likeContainer, readMoreBtn);

        // Evento de clique para curtir
        let doramaLiked = false;
        likeBtn.addEventListener('click', () => {
            if (!doramaLiked) {
                count++;
                likeBtn.style.background = '#ff6b81';
                likeBtn.style.color = '#fff';
                likeBtn.innerHTML = '💖 Curtido!';
                doramaLiked = true;
            } else {
                count--;
                likeBtn.style.background = 'none';
                likeBtn.style.color = '#ff6b81';
                likeBtn.innerHTML = '❤️ Curtir';
                doramaLiked = false;
            }
            likeCounter.innerText = `${count} dorameiros curtiram`;
            localStorage.setItem(`post_likes_${index}`, count);
        });
    });
});

/* ==========================================================================
   2. BARRA DE PESQUISA (FILTRO DINÂMICO DE POSTS)
   ========================================================================== */
// Vamos adicionar uma barra de pesquisa no topo da Sidebar dinamicamente
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('aside');
    
    if (sidebar) {
        const searchTitle = document.createElement('h3');
        searchTitle.innerText = 'Buscar no Blog';
        
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Digite um dorama ou tema...';
        searchInput.style.width = '100%';
        searchInput.style.padding = '10px';
        searchInput.style.border = '1px solid #e0e0e0';
        searchInput.style.borderRadius = '6px';
        searchInput.style.marginBottom = '1.5rem';
        searchInput.style.outline = 'none';
        searchInput.style.fontSize = '0.95rem';

        // Estilo de foco na pesquisa
        searchInput.addEventListener('focus', () => searchInput.style.borderColor = '#ff6b81');
        searchInput.addEventListener('blur', () => searchInput.style.borderColor = '#e0e0e0');

        // Insere no topo da barra lateral
        sidebar.insertBefore(searchInput, sidebar.firstChild);
        sidebar.insertBefore(searchTitle, searchInput);

        // Lógica de filtragem dos posts
        searchInput.addEventListener('keyup', (e) => {
            const term = e.target.value.toLowerCase();
            const posts = document.querySelectorAll('.post');

            posts.forEach(post => {
                const title = post.querySelector('h2').innerText.toLowerCase();
                const content = post.querySelector('p').innerText.toLowerCase();
                const meta = post.querySelector('.post-meta').innerText.toLowerCase();

                if (title.includes(term) || content.includes(term) || meta.includes(term)) {
                    post.style.display = 'block';
                } else {
                    post.style.display = 'none';
                }
            });
        });
    }
});

/* ==========================================================================
   3. AVISO DE SELEÇÃO DE TEXTO (EASTER EGG DIVERTIDO)
   ========================================================================== */
// Quando o usuário tenta copiar algo, exibe uma mensagem fofa no console
document.addEventListener('copy', () => {
    console.log('%c✨ "Não se esqueça de adicionar esse dorama na sua lista infinita!" - Mundo dos Doramas ✨', 'color: #ff6b81; font-size: 14px; font-weight: bold;');
});