
/**
 * =====================================================
 * SALÃO BETH - BELEZA & ESTILO
 * Script Principal
 * =====================================================
 *
 * ÍNDICE:
 * 1. Menu Mobile
 * 2. Scroll Suave
 * 3. FAQ Acordeão
 * 4. Header, Barra de Progresso, Link Ativo e Voltar ao Topo
 * 5. Animações de Entrada
 * 6. Links WhatsApp (Geral e por Serviço)
 * 7. Mapa (Google Maps)
 * 8. Fotos da Loja
 * 9. Carrinho de Compras + Toast
 * 10. Busca, Filtro e Contador da Loja
 * 11. Modal de Visualização Rápida do Produto
 *
 * =====================================================
 */

document.addEventListener('DOMContentLoaded', function() {

    /* =====================================================
       1. MENU MOBILE (HAMBÚRGUER)
       ===================================================== */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        const fecharMenu = () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        };

        navToggle.addEventListener('click', function() {
            const ativo = navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', ativo ? 'true' : 'false');
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', fecharMenu);
        });

        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                fecharMenu();
            }
        });
    }

    /* =====================================================
       2. SCROLL SUAVE
       ===================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerEl = document.querySelector('.header');
                    const headerHeight = headerEl ? headerEl.offsetHeight : 0;
                    const targetPosition = target.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /* =====================================================
       3. FAQ ACORDEÃO
       ===================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');

            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const btn = otherItem.querySelector('.faq-question');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });

            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* =====================================================
       4. HEADER, BARRA DE PROGRESSO, LINK ATIVO E TOPO
       ===================================================== */
    const header = document.getElementById('header');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    const secoes = Array.from(navLinks)
        .map(a => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

    const atualizarScroll = () => {
        const currentScroll = window.pageYOffset;

        if (header) {
            header.classList.toggle('scrolled', currentScroll > 50);
        }

        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (currentScroll / docHeight) * 100) : 0;
            scrollProgress.style.width = pct + '%';
        }

        if (backToTop) {
            backToTop.classList.toggle('visible', currentScroll > 400);
        }

        const headerHeight = header ? header.offsetHeight + 40 : 100;
        let secaoAtual = secoes[0] ? secoes[0].id : '';
        secoes.forEach(sec => {
            if (currentScroll + headerHeight >= sec.offsetTop) {
                secaoAtual = sec.id;
            }
        });
        navLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + secaoAtual);
        });
    };

    window.addEventListener('scroll', atualizarScroll, { passive: true });
    atualizarScroll();

    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* =====================================================
       5. ANIMAÇÕES DE ENTRADA
       ===================================================== */
    const animateElements = document.querySelectorAll(
        '.servico-card, .beneficio-card, .faq-item, .feature, .produto-card, .info-item'
    );

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries, obs) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    obs.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -30px 0px',
            threshold: 0.08
        });

        animateElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
            observer.observe(el);
        });
    }

    /* =====================================================
       6. LINKS WHATSAPP (GERAL E POR SERVIÇO)
       ===================================================== */
    document.querySelectorAll('.servico-card').forEach(card => {
        const link = card.querySelector('.btn-servico');
        const titulo = card.querySelector('h3');
        if (link && titulo) {
            const msgServico = encodeURIComponent(
                `Olá! Gostaria de agendar um horário para ${titulo.textContent.trim()} no Salão Beth.`
            );
            link.setAttribute('href', `https://wa.me/5511963211919?text=${msgServico}`);
        }
    });

    const defaultMessage = encodeURIComponent(
        'Olá! Gostaria de agendar um horário no Salão Beth.'
    );

    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        const currentHref = link.getAttribute('href');
        if (currentHref && !currentHref.includes('text=')) {
            link.setAttribute('href', `${currentHref}?text=${defaultMessage}`);
        }
    });

    /* =====================================================
       7. MAPA CLICK (GOOGLE MAPS)
       ===================================================== */
    const mapaPlaceholder = document.querySelector('.mapa-placeholder');

    if (mapaPlaceholder) {
        const abrirMapa = () => {
            const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' +
                encodeURIComponent('Rua Ruth Franco Rocha, 250, Vila Batista, Bragança Paulista - SP, 12908-730');
            window.open(mapsUrl, '_blank', 'noopener');
        };

        mapaPlaceholder.addEventListener('click', abrirMapa);
        mapaPlaceholder.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                abrirMapa();
            }
        });
    }

    /* =====================================================
       8. FOTOS DA LOJA
       ===================================================== */
    document.querySelectorAll('.produto-image img').forEach(img => {
        img.addEventListener('error', function() {
            img.classList.add('sem-foto');
        });
        if (img.complete && img.naturalWidth === 0) {
            img.classList.add('sem-foto');
        }
    });

    /* =====================================================
       9. CARRINHO DE COMPRAS + TOAST
       ===================================================== */
    const WHATSAPP_PEDIDOS = '5511963211919';
    const CHAVE_CARRINHO = 'salaoBethCarrinho2';

    const cartBtn = document.getElementById('cartBtn');
    const cartCount = document.getElementById('cartCount');
    const cartPanel = document.getElementById('cartPanel');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');
    const cartCheckout = document.getElementById('cartCheckout');
    const cartClear = document.getElementById('cartClear');

    const toastEl = document.getElementById('toast');
    const toastTexto = document.getElementById('toastTexto');
    const toastVerCarrinho = document.getElementById('toastVerCarrinho');
    let toastTimer = null;

    const mostrarToast = (nomeProduto) => {
        if (!toastEl || !toastTexto) return;
        toastTexto.textContent = `"${nomeProduto}" adicionado!`;
        toastEl.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('visible');
        }, 3200);
    };

    let adicionarItemAoCarrinho = null;

    if (cartBtn && cartPanel && cartItemsEl && cartTotalEl && cartCount) {
        let carrinho = {};
        const cards = document.querySelectorAll('.produto-card');

        const idDoCard = (card, posicao) => {
            const img = card.querySelector('.produto-image img');
            const src = img ? img.getAttribute('src') : '';
            const arquivo = src ? src.match(/([^\/]+)\.[a-z0-9]+$/i) : null;
            return arquivo ? arquivo[1] : 'produto-' + (posicao + 1);
        };

        const cardsPorId = {};
        cards.forEach((card, i) => {
            cardsPorId[idDoCard(card, i)] = card;
        });

        const lerPreco = (texto) => {
            if (!texto || /consulta/i.test(texto)) return null;
            const limpo = texto.replace(/[^\d,]/g, '').replace(',', '.');
            const n = parseFloat(limpo);
            return isNaN(n) || n <= 0 ? null : n;
        };

        const formatarPreco = (valor) =>
            valor === null
                ? 'Sob consulta'
                : valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        const salvar = () => {
            try {
                localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
            } catch (e) {
                /* sem armazenamento local */
            }
        };

        const carregar = () => {
            try {
                const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));
                if (salvo && typeof salvo === 'object') {
                    Object.keys(salvo).forEach(id => {
                        const item = salvo[id];
                        if (item && item.qtd > 0 && typeof item.nome === 'string') {
                            carrinho[id] = {
                                nome: item.nome,
                                preco: item.preco === null ? null : (Number(item.preco) || null),
                                qtd: Math.floor(item.qtd),
                                img: typeof item.img === 'string' ? item.img : ''
                            };
                        }
                    });
                }
            } catch (e) {
                carrinho = {};
            }

            Object.keys(carrinho).forEach(id => {
                const card = cardsPorId[id];
                if (card) {
                    const imgEl = card.querySelector('.produto-image img');
                    const h3El = card.querySelector('h3');
                    const precoEl = card.querySelector('.preco');
                    if (h3El) carrinho[id].nome = h3El.textContent.trim();
                    if (precoEl) carrinho[id].preco = lerPreco(precoEl.textContent);
                    carrinho[id].img = imgEl ? (imgEl.getAttribute('src') || '') : '';
                }
            });
        };

        const desenhar = () => {
            const ids = Object.keys(carrinho);
            let total = 0;
            let quantidade = 0;
            let temConsulta = false;

            cartItemsEl.innerHTML = '';

            if (ids.length === 0) {
                const vazio = document.createElement('p');
                vazio.className = 'cart-empty';
                vazio.textContent = 'Seu carrinho está vazio.';
                cartItemsEl.appendChild(vazio);
            }

            ids.forEach(id => {
                const item = carrinho[id];
                if (item.preco === null) {
                    temConsulta = true;
                } else {
                    total += item.preco * item.qtd;
                }
                quantidade += item.qtd;

                const linha = document.createElement('div');
                linha.className = 'cart-item';

                if (item.img) {
                    const thumb = document.createElement('img');
                    thumb.className = 'cart-item-thumb';
                    thumb.src = item.img;
                    thumb.alt = item.nome;
                    thumb.addEventListener('error', () => thumb.remove());
                    linha.appendChild(thumb);
                }

                const info = document.createElement('div');
                info.className = 'cart-item-info';
                const nome = document.createElement('strong');
                nome.textContent = item.nome;
                const preco = document.createElement('span');
                preco.textContent = formatarPreco(item.preco);
                info.appendChild(nome);
                info.appendChild(preco);

                const controle = document.createElement('div');
                controle.className = 'cart-item-qty';

                const menos = document.createElement('button');
                menos.type = 'button';
                menos.textContent = '−';
                menos.dataset.acao = 'menos';
                menos.dataset.id = id;
                menos.setAttribute('aria-label', 'Diminuir quantidade');

                const qtd = document.createElement('span');
                qtd.textContent = String(item.qtd);

                const mais = document.createElement('button');
                mais.type = 'button';
                mais.textContent = '+';
                mais.dataset.acao = 'mais';
                mais.dataset.id = id;
                mais.setAttribute('aria-label', 'Aumentar quantidade');

                controle.appendChild(menos);
                controle.appendChild(qtd);
                controle.appendChild(mais);

                const remover = document.createElement('button');
                remover.type = 'button';
                remover.className = 'cart-remove';
                remover.textContent = '✕';
                remover.dataset.acao = 'remover';
                remover.dataset.id = id;
                remover.setAttribute('aria-label', 'Remover item');

                linha.appendChild(info);
                linha.appendChild(controle);
                linha.appendChild(remover);
                cartItemsEl.appendChild(linha);
            });

            if (ids.length === 0) {
                cartTotalEl.textContent = formatarPreco(0);
            } else if (temConsulta && total === 0) {
                cartTotalEl.textContent = 'Sob consulta';
            } else if (temConsulta) {
                cartTotalEl.textContent = `${formatarPreco(total)} + itens sob consulta`;
            } else {
                cartTotalEl.textContent = formatarPreco(total);
            }

            cartCount.textContent = String(quantidade);
            cartCount.classList.toggle('visible', quantidade > 0);
            if (cartCheckout) cartCheckout.disabled = ids.length === 0;
            if (cartClear) cartClear.style.display = ids.length === 0 ? 'none' : '';
        };

        const abrir = () => {
            if (toastEl) toastEl.classList.remove('visible');
            cartPanel.classList.add('active');
            if (cartOverlay) cartOverlay.classList.add('active');
            cartPanel.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const fechar = () => {
            if (!cartPanel.classList.contains('active')) return;
            cartPanel.classList.remove('active');
            if (cartOverlay) cartOverlay.classList.remove('active');
            cartPanel.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        adicionarItemAoCarrinho = (card) => {
            const id = idDoCard(card, Array.from(cards).indexOf(card));
            const h3El = card.querySelector('h3');
            const precoEl = card.querySelector('.preco');
            const imgEl = card.querySelector('.produto-image img');

            const nome = h3El ? h3El.textContent.trim() : 'Produto';
            const preco = precoEl ? lerPreco(precoEl.textContent) : null;
            const img = imgEl ? (imgEl.getAttribute('src') || '') : '';

            if (carrinho[id]) {
                carrinho[id].qtd += 1;
            } else {
                carrinho[id] = { nome, preco, qtd: 1, img };
            }

            salvar();
            desenhar();
            mostrarToast(nome);
        };

        document.querySelectorAll('.btn-carrinho').forEach(botao => {
            botao.addEventListener('click', function() {
                const card = botao.closest('.produto-card');
                if (!card) return;
                adicionarItemAoCarrinho(card);

                const textoOriginal = 'Adicionar ao carrinho';
                botao.textContent = 'Adicionado ✓';
                setTimeout(() => {
                    botao.textContent = textoOriginal;
                }, 1200);
            });
        });

        cartItemsEl.addEventListener('click', function(e) {
            const botao = e.target.closest('button[data-acao]');
            if (!botao) return;

            const id = botao.dataset.id;
            if (!id || !carrinho[id]) return;

            if (botao.dataset.acao === 'mais') {
                carrinho[id].qtd += 1;
            } else if (botao.dataset.acao === 'menos') {
                carrinho[id].qtd -= 1;
                if (carrinho[id].qtd <= 0) delete carrinho[id];
            } else if (botao.dataset.acao === 'remover') {
                delete carrinho[id];
            }

            salvar();
            desenhar();
        });

        cartBtn.addEventListener('click', abrir);
        if (cartClose) cartClose.addEventListener('click', fechar);
        if (cartOverlay) cartOverlay.addEventListener('click', fechar);
        if (toastVerCarrinho) toastVerCarrinho.addEventListener('click', abrir);

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') fechar();
        });

        if (cartClear) {
            cartClear.addEventListener('click', function() {
                carrinho = {};
                salvar();
                desenhar();
            });
        }

        if (cartCheckout) {
            cartCheckout.addEventListener('click', function() {
                const ids = Object.keys(carrinho);
                if (ids.length === 0) return;

                let mensagem = 'Olá! Gostaria de saber se você possui esses produtos disponíveis no Salão Beth:\n\n';
                ids.forEach(id => {
                    const item = carrinho[id];
                    const valorTxt = item.preco === null ? ' (sob consulta)' : ` (${formatarPreco(item.preco)} un.)`;
                    mensagem += `${item.qtd}x ${item.nome}${valorTxt}\n`;
                });

                window.open(
                    'https://wa.me/' + WHATSAPP_PEDIDOS + '?text=' + encodeURIComponent(mensagem),
                    '_blank',
                    'noopener'
                );
            });
        }

        carregar();
        desenhar();
    }

    /* =====================================================
       10. BUSCA, FILTRO E CONTADOR DA LOJA
       ===================================================== */
    const filtroBotoes = document.querySelectorAll('.filtro-btn');
    const campoBusca = document.getElementById('lojaBusca');
    const buscaLimpar = document.getElementById('buscaLimpar');
    const avisoVazio = document.getElementById('lojaVazio');
    const lojaContador = document.getElementById('lojaContador');
    const itensFiltraveis = document.querySelectorAll('.produtos-grid [data-categoria]');
    const totalProdutos = document.querySelectorAll('.produtos-grid .produto-card').length;
    let categoriaAtiva = 'todos';

    const normalizar = (texto) => texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    const aplicarFiltro = () => {
        const valorBusca = campoBusca ? campoBusca.value.trim() : '';
        const termos = normalizar(valorBusca).split(/\s+/).filter(Boolean);
        let encontrados = 0;

        if (buscaLimpar) {
            buscaLimpar.hidden = valorBusca.length === 0;
        }

        itensFiltraveis.forEach(item => {
            if (item.classList.contains('produtos-titulo')) {
                item.hidden = !(categoriaAtiva === 'todos' && termos.length === 0);
                return;
            }

            const nome = item.querySelector('h3');
            const descricao = item.querySelector('.produto-descricao');
            const texto = normalizar((nome ? nome.textContent : '') + ' ' + (descricao ? descricao.textContent : ''));

            const daCategoria = categoriaAtiva === 'todos' || item.dataset.categoria === categoriaAtiva;
            const bateBusca = termos.every(termo => texto.includes(termo));
            const mostrar = daCategoria && bateBusca;
            item.hidden = !mostrar;

            if (mostrar) {
                encontrados++;
                item.classList.add('in-view');
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }
        });

        if (avisoVazio) avisoVazio.hidden = encontrados > 0;
        if (lojaContador) {
            lojaContador.textContent = encontrados === totalProdutos
                ? `Mostrando todos os ${totalProdutos} produtos`
                : `Mostrando ${encontrados} de ${totalProdutos} produtos`;
        }
    };

    filtroBotoes.forEach(botao => {
        botao.addEventListener('click', function() {
            categoriaAtiva = botao.dataset.filtro || 'todos';
            filtroBotoes.forEach(b => {
                b.classList.toggle('active', b === botao);
                b.setAttribute('aria-pressed', b === botao ? 'true' : 'false');
            });
            aplicarFiltro();
        });
    });

    if (campoBusca) {
        campoBusca.addEventListener('input', aplicarFiltro);
    }

    if (buscaLimpar && campoBusca) {
        buscaLimpar.addEventListener('click', function() {
            campoBusca.value = '';
            campoBusca.focus();
            aplicarFiltro();
        });
    }

    aplicarFiltro();

    /* =====================================================
       11. MODAL DE VISUALIZAÇÃO RÁPIDA DO PRODUTO
       ===================================================== */
    const modal = document.getElementById('produtoModal');
    const modalClose = document.getElementById('modalClose');
    const modalImg = document.getElementById('modalImg');
    const modalCategoria = document.getElementById('modalCategoria');
    const modalTitulo = document.getElementById('modalTitulo');
    const modalDesc = document.getElementById('modalDesc');
    const modalPreco = document.getElementById('modalPreco');
    const modalAddCart = document.getElementById('modalAddCart');
    const modalWhatsapp = document.getElementById('modalWhatsapp');

    const nomesCategorias = {
        shampoo: 'Shampoo e Condicionador',
        mascaras: 'Máscaras e Tratamentos',
        cremes: 'Cremes e Óleos Corporais',
        sabonetes: 'Sabonetes',
        desodorantes: 'Desodorantes',
        solar: 'Protetor Solar',
        perfumaria: 'Perfumaria'
    };

    let cardAtualModal = null;

    const fecharModal = () => {
        if (!modal) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        cardAtualModal = null;
    };

    if (modal) {
        document.querySelectorAll('.produto-card .produto-image').forEach(imgWrap => {
            imgWrap.addEventListener('click', function() {
                const card = imgWrap.closest('.produto-card');
                const img = imgWrap.querySelector('img');
                if (!card || !img || img.classList.contains('sem-foto')) return;

                cardAtualModal = card;
                const cat = card.dataset.categoria || '';
                const h3El = card.querySelector('h3');
                const descEl = card.querySelector('.produto-descricao');
                const precoEl = card.querySelector('.preco');
                const whatsLink = card.querySelector('.btn-whatsapp');

                const titulo = h3El ? h3El.textContent.trim() : '';
                const desc = descEl ? descEl.textContent.trim() : '';
                const precoTxt = precoEl ? precoEl.textContent.trim() : '';

                if (modalImg) {
                    modalImg.src = img.getAttribute('src') || '';
                    modalImg.alt = titulo;
                }
                if (modalCategoria) modalCategoria.textContent = nomesCategorias[cat] || 'Loja Salão Beth';
                if (modalTitulo) modalTitulo.textContent = titulo;
                if (modalDesc) modalDesc.textContent = desc;
                if (modalPreco) {
                    modalPreco.textContent = precoTxt;
                    modalPreco.className = precoEl && precoEl.classList.contains('preco-consulta')
                        ? 'preco preco-consulta'
                        : 'preco';
                }
                if (modalWhatsapp) {
                    modalWhatsapp.href = whatsLink ? (whatsLink.getAttribute('href') || '#') : '#';
                }

                modal.classList.add('active');
                modal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            });
        });

        if (modalAddCart) {
            modalAddCart.addEventListener('click', function() {
                if (cardAtualModal && adicionarItemAoCarrinho) {
                    adicionarItemAoCarrinho(cardAtualModal);
                    fecharModal();
                }
            });
        }

        if (modalClose) modalClose.addEventListener('click', fecharModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) fecharModal();
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                fecharModal();
            }
        });
    }

});
