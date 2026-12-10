// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Comentário do código: observação para leitores, não é executado.
        // 1. CONFIGURAÇÃO GERAL, ESTADO E ÁUDIO (WEB AUDIO API)
// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Declara 'canvas' como variável (const); a linha também informa seu valor inicial/expressão.
        const canvas = document.getElementById('gameCanvas');
// Declara 'ctx' como variável (const); a linha também informa seu valor inicial/expressão.
        const ctx = canvas.getContext('2d');

// Declara a função 'resizeCanvas' com parâmetros ; bloco seguinte contém o procedimento.
        function resizeCanvas() {
// Atribui ou atualiza variável/estado com a expressão à direita.
            canvas.width = window.innerWidth;
// Atribui ou atualiza variável/estado com a expressão à direita.
            canvas.height = window.innerHeight;
// Fecha o bloco/objeto iniciado anteriormente.
        }
// Registra um ouvinte; a callback será acionada quando ocorrer o evento.
        window.addEventListener('resize', resizeCanvas);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
        resizeCanvas();

// Declara 'state' como variável (const); a linha também informa seu valor inicial/expressão.
        const state = {
// Define o campo/propriedade 'scene' com o valor à direita.
            scene: 'OVERWORLD', // 'OVERWORLD' | 'CABIN' | 'COMPUTER'
// Define o campo/propriedade 'player' com o valor à direita.
            player: {
// Define o campo/propriedade 'x' com o valor à direita.
                x: 950,
// Define o campo/propriedade 'y' com o valor à direita.
                y: 535,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 245,
// Define o campo/propriedade 'dir' com o valor à direita.
                dir: 'down',
// Define o campo/propriedade 'walkCycle' com o valor à direita.
                walkCycle: 0
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Define o campo/propriedade 'cabinPlayer' com o valor à direita.
            cabinPlayer: {
// Define o campo/propriedade 'x' com o valor à direita.
                x: 260,
// Define o campo/propriedade 'y' com o valor à direita.
                y: 360,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 215,
// Define o campo/propriedade 'dir' com o valor à direita.
                dir: 'right',
// Define o campo/propriedade 'walkCycle' com o valor à direita.
                walkCycle: 0
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Define o campo/propriedade 'keys' com o valor à direita.
            keys: {},
// Define o campo/propriedade 'touchDir' com o valor à direita.
            touchDir: null,
// Define o campo/propriedade 'nearbyInteractable' com o valor à direita.
            nearbyInteractable: null,
// Define o campo/propriedade 'dialogue' com o valor à direita.
            dialogue: {
// Define o campo/propriedade 'active' com o valor à direita.
                active: false,
// Define o campo/propriedade 'speaker' com o valor à direita.
                speaker: '',
// Define o campo/propriedade 'role' com o valor à direita.
                role: '',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🎩',
// Define o campo/propriedade 'lines' com o valor à direita.
                lines: [],
// Define o campo/propriedade 'index' com o valor à direita.
                index: 0
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Define o campo/propriedade 'computerTab' com o valor à direita.
            computerTab: 'projects',
// Define o campo/propriedade 'computerButtons' com o valor à direita.
            computerButtons: [],
// Define o campo/propriedade 'portExeOpen' com o valor à direita.
            portExeOpen: false,
// Define o campo/propriedade 'gameMinutes' com o valor à direita.
            gameMinutes: 9 * 60 + 30,
// Define o campo/propriedade 'timeAccumulator' com o valor à direita.
            timeAccumulator: 0
// Fecha o bloco/objeto iniciado anteriormente.
        };

// Comentário do código: observação para leitores, não é executado.
        // Sistema de Áudio Ambiente Marítimo (Web Audio API)
// Declara 'audioCtx' como variável (let); a linha também informa seu valor inicial/expressão.
        let audioCtx = null;
// Declara 'musicPlaying' como variável (let); a linha também informa seu valor inicial/expressão.
        let musicPlaying = false;
// Declara 'musicInterval' como variável (let); a linha também informa seu valor inicial/expressão.
        let musicInterval = null;

// Declara a função 'toggleMusic' com parâmetros ; bloco seguinte contém o procedimento.
        function toggleMusic() {
// Declara 'iconEl' como variável (const); a linha também informa seu valor inicial/expressão.
            const iconEl = document.getElementById('musicIcon');
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (musicPlaying) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                musicPlaying = false;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (musicInterval) clearInterval(musicInterval);
// Lê/define texto simples de um elemento HTML.
                iconEl.textContent = '🔇';
// Devolve um valor à função chamadora e encerra a execução da função.
                return;
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Inicia bloco em que erros podem ser capturados/tratados.
            try {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (!audioCtx) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (audioCtx.state === 'suspended') audioCtx.resume();
// Atribui ou atualiza variável/estado com a expressão à direita.
                musicPlaying = true;
// Lê/define texto simples de um elemento HTML.
                iconEl.textContent = '🔊';

// Declara 'melody' como variável (const); a linha também informa seu valor inicial/expressão.
                const melody = [261.63, 329.63, 392.00, 523.25, 493.88, 392.00, 329.63, 293.66];
// Declara 'step' como variável (let); a linha também informa seu valor inicial/expressão.
                let step = 0;
// Declara 'playNote' como variável (const); a linha também informa seu valor inicial/expressão.
                const playNote = () => {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (!musicPlaying || !audioCtx) return;
// Declara 'osc' como variável (const); a linha também informa seu valor inicial/expressão.
                    const osc = audioCtx.createOscillator();
// Declara 'gain' como variável (const); a linha também informa seu valor inicial/expressão.
                    const gain = audioCtx.createGain();
// Atribui ou atualiza variável/estado com a expressão à direita.
                    osc.type = 'triangle';
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    osc.frequency.setValueAtTime(melody[step % melody.length], audioCtx.currentTime);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + 0.48);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    osc.connect(gain);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    gain.connect(audioCtx.destination);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    osc.start();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    osc.stop(audioCtx.currentTime + 0.5);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    step++;
// Fecha o bloco/objeto iniciado anteriormente.
                };
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                playNote();
// Agenda callback para repetir em intervalos regulares.
                musicInterval = setInterval(playNote, 520);
// Fecha o bloco/objeto iniciado anteriormente.
            } catch (err) {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                console.warn('Áudio indisponível:', err);
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // Visão Focada no Computador com Fundo Windows Realista, Janela do Going Merry + Teclado, Mouse, Mapas, Pergaminhos, Cadernos e Lápis
// Declara a função 'drawFocusedComputerScene' com parâmetros ; bloco seguinte contém o procedimento.
        function drawFocusedComputerScene() {
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.computerButtons = [];

// Comentário do código: observação para leitores, não é executado.
            // Parede interna de tábuas de madeira do Going Merry
// Declara 'cabinWallGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const cabinWallGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            cabinWallGrad.addColorStop(0, '#3b1a08');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            cabinWallGrad.addColorStop(0.5, '#59290e');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            cabinWallGrad.addColorStop(1, '#2d1305');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = cabinWallGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(0, 0, canvas.width, canvas.height);

// Comentário do código: observação para leitores, não é executado.
            // Linhas verticais das tábuas da parede da cabine
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = 'rgba(28, 12, 3, 0.38)';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let wx = 0; wx < canvas.width; wx += 64) {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(wx, 0);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(wx, canvas.height);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Janela estilo cabine do navio Going Merry (moldura naval com rebites de latão e travessas)
// Declara 'winW' como variável (const); a linha também informa seu valor inicial/expressão.
            const winW = Math.min(1560, canvas.width - 48);
// Declara 'winH' como variável (const); a linha também informa seu valor inicial/expressão.
            const winH = Math.max(240, Math.floor(canvas.height * 0.55));
// Declara 'winX' como variável (const); a linha também informa seu valor inicial/expressão.
            const winX = Math.floor((canvas.width - winW) / 2);
// Declara 'winY' como variável (const); a linha também informa seu valor inicial/expressão.
            const winY = 18;

// Comentário do código: observação para leitores, não é executado.
            // Céu azul pela janela
// Declara 'skyGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const skyGrad = ctx.createLinearGradient(0, winY, 0, winY + winH * 0.58);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            skyGrad.addColorStop(0, '#38bdf8');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            skyGrad.addColorStop(1, '#bae6fd');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = skyGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(winX, winY, winW, winH);

// Comentário do código: observação para leitores, não é executado.
            // Silhueta da Cidade de Loguetown à esquerda pela janela
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Declara 'cityBaseY' como variável (const); a linha também informa seu valor inicial/expressão.
            const cityBaseY = winY + Math.floor(winH * 0.58);
// Declara 'cityBuildings' como variável (const); a linha também informa seu valor inicial/expressão.
            const cityBuildings = [
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { ox: 12, w: 30, h: 46, roof: '#991b1b' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { ox: 46, w: 36, h: 56, roof: '#1d4ed8' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { ox: 86, w: 28, h: 48, roof: '#475569' }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ];
// Percorre cada elemento da coleção e executa callback para ele.
            cityBuildings.forEach((cb) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#f1f5f9';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(winX + cb.ox, cityBaseY - cb.h, cb.w, cb.h);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = cb.roof;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(winX + cb.ox - 2, cityBaseY - cb.h - 7, cb.w + 4, 7);
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Mar azul brilhante na metade inferior da janela do navio
// Declara 'winSeaGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const winSeaGrad = ctx.createLinearGradient(0, cityBaseY, 0, winY + winH);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            winSeaGrad.addColorStop(0, '#0284c7');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            winSeaGrad.addColorStop(1, '#0369a1');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = winSeaGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(winX, cityBaseY, winW, winY + winH - cityBaseY);

// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#7dd3fc';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Declara 'waveShift' como variável (const); a linha também informa seu valor inicial/expressão.
            const waveShift = Math.sin(Date.now() * 0.0022) * 10;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let wy = cityBaseY + 12; wy < winY + winH - 8; wy += 14) {
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let wx = winX + 18; wx < winX + winW - 45; wx += 68) {
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(wx + waveShift, wy);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(wx + 28 + waveShift, wy);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Moldura naval robusta de madeira e latão da janela do Going Merry
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 10;
// Desenha contorno retangular no canvas.
            ctx.strokeRect(winX, winY, winW, winH);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#78350f';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 4;
// Desenha contorno retangular no canvas.
            ctx.strokeRect(winX, winY, winW, winH);

// Comentário do código: observação para leitores, não é executado.
            // Divisórias verticais da janela do navio (3 painéis)
// Percorre cada elemento da coleção e executa callback para ele.
            [winX + Math.floor(winW * 0.33), winX + Math.floor(winW * 0.67)].forEach((divX) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#3f1d09';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(divX - 5, winY, 10, winH);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#eab308';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(divX, winY + 14, 2.5, 0, Math.PI * 2);
// Define arco/círculo no caminho do canvas.
                ctx.arc(divX, winY + winH - 14, 2.5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Tampo da mesa de madeira bem delimitado na parte inferior
// Declara 'deskY' como variável (const); a linha também informa seu valor inicial/expressão.
            const deskY = winY + winH + 10;
// Declara 'deskGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const deskGrad = ctx.createLinearGradient(0, deskY, 0, canvas.height);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            deskGrad.addColorStop(0, '#7c370c');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            deskGrad.addColorStop(0.18, '#662b08');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            deskGrad.addColorStop(1, '#3f1804');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = deskGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(0, deskY, canvas.width, canvas.height - deskY);

// Comentário do código: observação para leitores, não é executado.
            // Borda frontal e moldura superior delimitando claramente a mesa
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#9a4409';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(0, deskY, canvas.width, 8);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#230d02';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(0, deskY);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(canvas.width, deskY);
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(0, deskY + 8);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(canvas.width, deskY + 8);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Tábuas longitudinais da mesa
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = 'rgba(28, 10, 2, 0.35)';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.5;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let gy = deskY + 38; gy < canvas.height; gy += 36) {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(0, gy);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(canvas.width, gy);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // =========================================================================
// Comentário do código: observação para leitores, não é executado.
            // MONITOR MAIOR (LARGURA E ALTURA AMPLIADAS) + TECLADO COM TECLAS MENORES
// Comentário do código: observação para leitores, não é executado.
            // =========================================================================
// Declara 'monH' como variável (const); a linha também informa seu valor inicial/expressão.
            const monH = Math.min(650, Math.floor(canvas.height * 0.72));
// Declara 'monW' como variável (const); a linha também informa seu valor inicial/expressão.
            const monW = Math.min(960, Math.floor(monH * 1.46));
// Declara 'monX' como variável (const); a linha também informa seu valor inicial/expressão.
            const monX = Math.floor((canvas.width - monW) / 2);
// Declara 'monY' como variável (const); a linha também informa seu valor inicial/expressão.
            const monY = Math.max(22, deskY - monH + 18);

// Comentário do código: observação para leitores, não é executado.
            // Sombra oval da base do monitor sobre a mesa
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(monX + monW / 2, monY + monH + 26, monW * 0.44, 13, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Comentário do código: observação para leitores, não é executado.
            // Suporte e base do monitor
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#334155';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(monX + monW / 2 - 54, monY + monH, 108, 20);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#475569';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(monX + monW / 2 - 114, monY + monH + 18, 228, 13);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(monX + monW / 2 - 114, monY + monH + 18, 228, 13);

// Comentário do código: observação para leitores, não é executado.
            // Moldura externa do monitor com LED verde
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#0f172a';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#475569';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 4.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.roundRect(monX, monY, monW, monH, 6);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // LED verde de energia no canto inferior direito da moldura
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#22c55e';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(monX + monW - 20, monY + monH - 10, 4.5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Comentário do código: observação para leitores, não é executado.
            // Teclado mecânico com quadrados (teclas) menores e bem definidos
// Declara 'kbW' como variável (const); a linha também informa seu valor inicial/expressão.
            const kbW = Math.min(620, Math.floor(canvas.width * 0.45));
// Declara 'kbH' como variável (const); a linha também informa seu valor inicial/expressão.
            const kbH = 74;
// Declara 'kbX' como variável (const); a linha também informa seu valor inicial/expressão.
            const kbX = Math.floor(monX + (monW - kbW) / 2 - 34);
// Declara 'kbY' como variável (const); a linha também informa seu valor inicial/expressão.
            const kbY = Math.min(canvas.height - kbH - 8, monY + monH + 42);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.5)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(kbX + 5, kbY + 6, kbW, kbH);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#e2e8f0';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(kbX, kbY, kbW, kbH);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(kbX, kbY, kbW, kbH);

// Comentário do código: observação para leitores, não é executado.
            // 4 fileiras de teclas menores (quadrados mais compactos)
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#475569';
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let row = 0; row < 4; row++) {
// Declara 'ky' como variável (const); a linha também informa seu valor inicial/expressão.
                const ky = kbY + 9 + row * 15;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let kx = kbX + 10; kx < kbX + kbW - 20; kx += 20) {
// Declara 'keyW' como variável (const); a linha também informa seu valor inicial/expressão.
                    const keyW = (row === 3 && kx > kbX + kbW * 0.30 && kx < kbX + kbW * 0.58) ? 92 : 15;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(kx, ky, keyW, 10);
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (keyW > 20) kx += 76;
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Mouse proporcional ao lado direito do teclado
// Declara 'mouseX' como variável (const); a linha também informa seu valor inicial/expressão.
            const mouseX = kbX + kbW + 24;
// Declara 'mouseY' como variável (const); a linha também informa seu valor inicial/expressão.
            const mouseY = kbY + 2;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.5)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.roundRect(mouseX + 5, mouseY + 5, 50, 72, 15);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#0f172a';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#cbd5e1';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.roundRect(mouseX, mouseY, 50, 72, 15);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#334155';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mouseX + 4, mouseY + 29);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mouseX + 46, mouseY + 29);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mouseX + 21, mouseY + 9, 8, 16);

// Comentário do código: observação para leitores, não é executado.
            // Objetos BEM MAIORES sobre a mesa ao redor do teclado (Mapas, Pergaminhos, Cadernos, Lápis e Canetões)
// Declara 'leftDeskX' como variável (const); a linha também informa seu valor inicial/expressão.
            const leftDeskX = Math.max(24, kbX - 295);
// Declara 'itemsY' como variável (const); a linha também informa seu valor inicial/expressão.
            const itemsY = deskY + 20;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (kbX - leftDeskX > 140) {
// Comentário do código: observação para leitores, não é executado.
                // Mapa náutico grande à esquerda
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(15, 23, 42, 0.38)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 5, itemsY + 5, 175, 118);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#fef3c7';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#78350f';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX, itemsY, 175, 118);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(leftDeskX, itemsY, 175, 118);

// Comentário do código: observação para leitores, não é executado.
                // Ilhas e rota pontilhada no mapa
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#86efac';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.ellipse(leftDeskX + 45, itemsY + 42, 20, 14, 0.2, 0, Math.PI * 2);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.ellipse(leftDeskX + 130, itemsY + 78, 22, 15, -0.3, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#dc2626';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 3;
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.setLineDash([6, 5]);
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(leftDeskX + 22, itemsY + 90);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.quadraticCurveTo(leftDeskX + 88, itemsY + 45, leftDeskX + 148, itemsY + 28);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.setLineDash([]);

// Comentário do código: observação para leitores, não é executado.
                // Dois pergaminhos enrolados grandes com fita vermelha
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#fde68a';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#78350f';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 10, itemsY + 130, 155, 26);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(leftDeskX + 10, itemsY + 130, 155, 26);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#dc2626';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 82, itemsY + 130, 12, 26);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#fef08a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 22, itemsY + 162, 138, 22);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(leftDeskX + 22, itemsY + 162, 138, 22);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#b91c1c';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 85, itemsY + 162, 11, 22);

// Comentário do código: observação para leitores, não é executado.
                // Canetão azul, canetão preto e lápis amarelo maiores ao lado do mapa
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#2563eb';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 190, itemsY + 12, 14, 94);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(leftDeskX + 190, itemsY + 12, 14, 94);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#1e3a8a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 190, itemsY + 12, 14, 22);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#334155';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 212, itemsY + 22, 14, 88);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(leftDeskX + 212, itemsY + 22, 14, 88);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#0f172a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 212, itemsY + 22, 14, 20);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#facc15';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(leftDeskX + 234, itemsY + 24, 10, 84);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(leftDeskX + 234, itemsY + 24, 10, 84);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#fed7aa';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(leftDeskX + 234, itemsY + 24);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(leftDeskX + 239, itemsY + 10);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(leftDeskX + 244, itemsY + 24);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Declara 'rightDeskX' como variável (const); a linha também informa seu valor inicial/expressão.
            const rightDeskX = mouseX + 84;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (canvas.width - rightDeskX > 150) {
// Comentário do código: observação para leitores, não é executado.
                // Caderno fechado grande capa dura à direita
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(15, 23, 42, 0.38)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 32, itemsY + 5, 144, 102);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#991b1b';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 26, itemsY, 144, 102);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(rightDeskX + 26, itemsY, 144, 102);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#eab308';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 34, itemsY + 3, 8, 96);

// Comentário do código: observação para leitores, não é executado.
                // Caderno aberto grande com páginas pautadas
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#ffffff';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#475569';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 6, itemsY + 82, 162, 86);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(rightDeskX + 6, itemsY + 82, 162, 86);
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(rightDeskX + 87, itemsY + 82);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(rightDeskX + 87, itemsY + 168);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#cbd5e1';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.5;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let ly = itemsY + 98; ly < itemsY + 160; ly += 12) {
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(rightDeskX + 16, ly);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(rightDeskX + 78, ly);
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(rightDeskX + 96, ly);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(rightDeskX + 158, ly);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }

// Comentário do código: observação para leitores, não é executado.
                // Canetão vermelho, canetão amarelo e lápis verde maiores
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#dc2626';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 182, itemsY + 14, 14, 94);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(rightDeskX + 182, itemsY + 14, 14, 94);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#7f1d1d';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 182, itemsY + 14, 14, 22);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#eab308';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 204, itemsY + 22, 14, 88);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(rightDeskX + 204, itemsY + 22, 14, 88);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#a16207';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 204, itemsY + 22, 14, 20);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#16a34a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rightDeskX + 226, itemsY + 26, 10, 84);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(rightDeskX + 226, itemsY + 26, 10, 84);
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // =========================================================================
// Comentário do código: observação para leitores, não é executado.
            // TELA INTERNA DO MONITOR: ÁREA DE TRABALHO DO WINDOWS + PORT.EXE
// Comentário do código: observação para leitores, não é executado.
            // =========================================================================
// Declara 'scrX' como variável (const); a linha também informa seu valor inicial/expressão.
            const scrX = monX + 14;
// Declara 'scrY' como variável (const); a linha também informa seu valor inicial/expressão.
            const scrY = monY + 14;
// Declara 'scrW' como variável (const); a linha também informa seu valor inicial/expressão.
            const scrW = monW - 28;
// Declara 'scrH' como variável (const); a linha também informa seu valor inicial/expressão.
            const scrH = monH - 36;

// Comentário do código: observação para leitores, não é executado.
            // Papel de parede clássico do Windows (Céu azul + nuvens + colina verde)
// Declara 'winSkyGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const winSkyGrad = ctx.createLinearGradient(0, scrY, 0, scrY + scrH * 0.65);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            winSkyGrad.addColorStop(0, '#1d4ed8');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            winSkyGrad.addColorStop(0.55, '#3b82f6');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            winSkyGrad.addColorStop(1, '#93c5fd');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = winSkyGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(scrX, scrY, scrW, scrH);

// Comentário do código: observação para leitores, não é executado.
            // Nuvens suaves no papel de parede Windows
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
            [
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [scrX + scrW * 0.25, scrY + scrH * 0.22, 42, 16],
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [scrX + scrW * 0.30, scrY + scrH * 0.20, 32, 14],
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [scrX + scrW * 0.72, scrY + scrH * 0.18, 48, 17],
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                [scrX + scrW * 0.78, scrY + scrH * 0.21, 34, 13]
// Percorre cada elemento da coleção e executa callback para ele.
            ].forEach(([cx, cy, rw, rh]) => {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Colina verde ondulada estilo Windows Bliss
// Declara 'hillGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const hillGrad = ctx.createLinearGradient(0, scrY + scrH * 0.5, 0, scrY + scrH);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hillGrad.addColorStop(0, '#4ade80');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hillGrad.addColorStop(0.45, '#22c55e');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hillGrad.addColorStop(1, '#15803d');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = hillGrad;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(scrX, scrY + scrH * 0.62);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(scrX + scrW * 0.42, scrY + scrH * 0.48, scrX + scrW, scrY + scrH * 0.68);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(scrX + scrW, scrY + scrH);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(scrX, scrY + scrH);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Comentário do código: observação para leitores, não é executado.
            // Ícones da Área de Trabalho do Windows (incluindo o executável port.exe)
// Declara 'desktopIcons' como variável (const); a linha também informa seu valor inicial/expressão.
            const desktopIcons = [
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: scrX + 14, y: scrY + 12, icon: '💻', label: 'Meu Computador', isExe: false },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: scrX + 14, y: scrY + 72, icon: '📁', label: 'Meus Documentos', isExe: false },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: scrX + 14, y: scrY + 132, icon: '🗑️', label: 'Lixeira', isExe: false },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: scrX + 14, y: scrY + 194, icon: '🪟', label: 'port.exe', isExe: true }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ];

// Percorre cada elemento da coleção e executa callback para ele.
            desktopIcons.forEach((ico) => {
// Declara 'boxW' como variável (const); a linha também informa seu valor inicial/expressão.
                const boxW = 78;
// Declara 'boxH' como variável (const); a linha também informa seu valor inicial/expressão.
                const boxH = 56;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (ico.isExe) {
// Comentário do código: observação para leitores, não é executado.
                    // Destaque de seleção no ícone executável port.exe
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = 'rgba(30, 64, 175, 0.45)';
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = 'rgba(191, 219, 254, 0.85)';
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = 1.5;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    ctx.roundRect(ico.x, ico.y, boxW, boxH, 6);
// Preenche a forma atual do canvas com a cor configurada.
                    ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
                    // Ícone de janela executável Windows (.exe)
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#f8fafc';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(ico.x + 23, ico.y + 8, 32, 24);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#1d4ed8';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(ico.x + 23, ico.y + 8, 32, 6);
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = '#0f172a';
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = 1.5;
// Desenha contorno retangular no canvas.
                    ctx.strokeRect(ico.x + 23, ico.y + 8, 32, 24);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#0f172a';
// Atribui ou atualiza variável/estado com a expressão à direita.
                    ctx.font = '800 11px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
                    ctx.textAlign = 'center';
// Renderiza texto no canvas nas coordenadas especificadas.
                    ctx.fillText(ico.label, ico.x + boxW / 2 + 1, ico.y + 49);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#ffffff';
// Renderiza texto no canvas nas coordenadas especificadas.
                    ctx.fillText(ico.label, ico.x + boxW / 2, ico.y + 48);

// Adiciona item ao final do array.
                    state.computerButtons.push({
// Define o campo/propriedade 'x' com o valor à direita.
                        x: ico.x,
// Define o campo/propriedade 'y' com o valor à direita.
                        y: ico.y,
// Define o campo/propriedade 'w' com o valor à direita.
                        w: boxW,
// Define o campo/propriedade 'h' com o valor à direita.
                        h: boxH,
// Define o campo/propriedade 'action' com o valor à direita.
                        action: 'open_port_exe'
// Fecha o bloco/objeto iniciado anteriormente.
                    });
// Fecha o bloco/objeto iniciado anteriormente.
                } else {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    ctx.font = '22px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
                    ctx.textAlign = 'center';
// Renderiza texto no canvas nas coordenadas especificadas.
                    ctx.fillText(ico.icon, ico.x + boxW / 2, ico.y + 28);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#0f172a';
// Atribui ou atualiza variável/estado com a expressão à direita.
                    ctx.font = '700 11px Inter, sans-serif';
// Renderiza texto no canvas nas coordenadas especificadas.
                    ctx.fillText(ico.label, ico.x + boxW / 2 + 1, ico.y + 47);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#ffffff';
// Renderiza texto no canvas nas coordenadas especificadas.
                    ctx.fillText(ico.label, ico.x + boxW / 2, ico.y + 46);
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Botão Sair [Esc] no canto superior direito da área de trabalho do Windows
// Declara 'exitBtn' como variável (const); a linha também informa seu valor inicial/expressão.
            const exitBtn = { x: scrX + scrW - 86, y: scrY + 10, w: 76, h: 24, action: 'exit' };
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#dc2626';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#ffffff';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.roundRect(exitBtn.x, exitBtn.y, exitBtn.w, exitBtn.h, 5);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#ffffff';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.font = '800 11px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.textAlign = 'center';
// Renderiza texto no canvas nas coordenadas especificadas.
            ctx.fillText('Sair [Esc]', exitBtn.x + exitBtn.w / 2, exitBtn.y + 16);
// Adiciona item ao final do array.
            state.computerButtons.push(exitBtn);

// Comentário do código: observação para leitores, não é executado.
            // Barra de Tarefas inferior do Windows com Botão Iniciar verde, atalho port.exe e Relógio
// Declara 'tbH' como variável (const); a linha também informa seu valor inicial/expressão.
            const tbH = 28;
// Declara 'tbY' como variável (const); a linha também informa seu valor inicial/expressão.
            const tbY = scrY + scrH - tbH;
// Declara 'tbGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const tbGrad = ctx.createLinearGradient(0, tbY, 0, tbY + tbH);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            tbGrad.addColorStop(0, '#3b82f6');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            tbGrad.addColorStop(0.2, '#1d4ed8');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            tbGrad.addColorStop(1, '#1e3a8a');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = tbGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(scrX, tbY, scrW, tbH);

// Comentário do código: observação para leitores, não é executado.
            // Botão Iniciar verde clássico do Windows
// Declara 'startGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const startGrad = ctx.createLinearGradient(0, tbY, 0, tbY + tbH);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            startGrad.addColorStop(0, '#4ade80');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            startGrad.addColorStop(0.5, '#16a34a');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            startGrad.addColorStop(1, '#15803d');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = startGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(scrX, tbY, 84, tbH);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#ffffff';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.font = 'italic 800 12px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.textAlign = 'center';
// Renderiza texto no canvas nas coordenadas especificadas.
            ctx.fillText('⊞ Iniciar', scrX + 42, tbY + 18);

// Comentário do código: observação para leitores, não é executado.
            // Botão na barra de tarefas para port.exe
// Declara 'tbPortBtn' como variável (const); a linha também informa seu valor inicial/expressão.
            const tbPortBtn = { x: scrX + 92, y: tbY + 3, w: 112, h: tbH - 6, action: 'open_port_exe' };
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = state.portExeOpen ? '#1e40af' : '#2563eb';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#93c5fd';
// Comentário do código: observação para leitores, não é executado.
            // Sincronizar posição da janela HTML port.exe centralizada dentro da tela do monitor sem zoom
// Declara 'portWinEl' como variável (const); a linha também informa seu valor inicial/expressão.
            const portWinEl = document.getElementById('portExeWindow');
// Declara 'portFrameEl' como variável (const); a linha também informa seu valor inicial/expressão.
            const portFrameEl = document.getElementById('portExeFrame');
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.portExeOpen) {
// Declara 'winX' como variável (const); a linha também informa seu valor inicial/expressão.
                const winX = scrX + 10;
// Declara 'winY' como variável (const); a linha também informa seu valor inicial/expressão.
                const winY = scrY + 8;
// Declara 'winW' como variável (const); a linha também informa seu valor inicial/expressão.
                const winW = scrW - 20;
// Declara 'winH' como variável (const); a linha também informa seu valor inicial/expressão.
                const winH = scrH - tbH - 14;
// Remove classe CSS do elemento, alterando estado/visual.
                portWinEl.classList.remove('hidden');
// Atribui ou atualiza variável/estado com a expressão à direita.
                portWinEl.style.left = `${winX}px`;
// Atribui ou atualiza variável/estado com a expressão à direita.
                portWinEl.style.top = `${winY}px`;
// Atribui ou atualiza variável/estado com a expressão à direita.
                portWinEl.style.width = `${winW}px`;
// Atribui ou atualiza variável/estado com a expressão à direita.
                portWinEl.style.height = `${winH}px`;

// Comentário do código: observação para leitores, não é executado.
                // Escala desktop 1280x720 ajustada ao tamanho interno da janela para tirar o zoom e centralizar
// Declara 'bodyW' como variável (const); a linha também informa seu valor inicial/expressão.
                const bodyW = Math.max(200, winW - 4);
// Declara 'bodyH' como variável (const); a linha também informa seu valor inicial/expressão.
                const bodyH = Math.max(150, winH - 28);
// Declara 'desktopW' como variável (const); a linha também informa seu valor inicial/expressão.
                const desktopW = 1280;
// Declara 'desktopH' como variável (const); a linha também informa seu valor inicial/expressão.
                const desktopH = 720;
// Declara 'fitScale' como variável (const); a linha também informa seu valor inicial/expressão.
                const fitScale = Math.min(bodyW / desktopW, bodyH / desktopH);
// Atribui ou atualiza variável/estado com a expressão à direita.
                portFrameEl.style.width = `${desktopW}px`;
// Atribui ou atualiza variável/estado com a expressão à direita.
                portFrameEl.style.height = `${desktopH}px`;
// Atribui ou atualiza variável/estado com a expressão à direita.
                portFrameEl.style.transform = `scale(${fitScale})`;
// Fecha o bloco/objeto iniciado anteriormente.
            } else {
// Adiciona classe CSS ao elemento, alterando estado/visual.
                portWinEl.classList.add('hidden');
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
        document.getElementById('btnMusic').addEventListener('click', toggleMusic);
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
        document.getElementById('btnGuide').addEventListener('click', () => {
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
            document.getElementById('guideModal').classList.remove('hidden');
// Fecha o bloco/objeto iniciado anteriormente.
        });
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
        document.getElementById('btnCloseGuide').addEventListener('click', () => {
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
            document.getElementById('guideModal').classList.add('hidden');
// Fecha o bloco/objeto iniciado anteriormente.
        });
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
        document.getElementById('btnCloseGuideBottom').addEventListener('click', () => {
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
            document.getElementById('guideModal').classList.add('hidden');
// Fecha o bloco/objeto iniciado anteriormente.
        });

// Comentário do código: observação para leitores, não é executado.
        // 18 Lojas maiores com arquitetura quadrada e perspectiva 2.5D sobre a rua estreita (Esquerda x=455..800, Direita x=1100..1445)
// Declara 'shopsData' como variável (const); a linha também informa seu valor inicial/expressão.
        const shopsData = [
// Comentário do código: observação para leitores, não é executado.
            // Lado Esquerdo (9 lojas)
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 1045, w: 345, h: 185, side: 'left', roof: '#7f1d1d', awning: '#b91c1c', itemType: 'swords', label: 'Espadas Ipponmatsu', desc: 'A lendária loja onde Zoro obteve a Sandai Kitetsu e a Yubashiri!' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 1255, w: 345, h: 185, side: 'left', roof: '#14532d', awning: '#15803d', itemType: 'barrels', label: 'Armazém & Suprimentos', desc: 'Barris de água doce, cordas e provisões para atravessar a Reverse Mountain.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 1465, w: 345, h: 185, side: 'left', roof: '#581c87', awning: '#7e22ce', itemType: 'clothes', label: 'Alfaiataria East Blue', desc: 'Cartolas, capas e trajes sob medida para oficiais Revolucionários.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 1675, w: 345, h: 185, side: 'left', roof: '#92400e', awning: '#d97706', itemType: 'food', label: 'Padaria & Carne Assada', desc: 'Pães dourados e carne assada no espeto com aroma irresistível!' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 1885, w: 345, h: 185, side: 'left', roof: '#115e59', awning: '#0f766e', itemType: 'potions', label: 'Botica & Ervas Marítimas', desc: 'Poções revitalizantes e remédios naturais preparados para longas viagens.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 2095, w: 345, h: 185, side: 'left', roof: '#9f1239', awning: '#be123c', itemType: 'food', label: 'Mercado de Tangerinas', desc: 'Frutas frescas do East Blue, incluindo mudas selecionadas de tangerineiras.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 2305, w: 345, h: 185, side: 'left', roof: '#3730a3', awning: '#4338ca', itemType: 'books', label: 'Livraria & Arquivos', desc: 'Enciclopédias marítimas, jornais do mundo e registros históricos.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 2515, w: 345, h: 185, side: 'left', roof: '#713f12', awning: '#a16207', itemType: 'swords', label: 'Ferraria & Âncoras', desc: 'Correntes de aço reforçado, canhões navais e ferragens pesadas.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 455, y: 2725, w: 345, h: 185, side: 'left', roof: '#1e293b', awning: '#334155', itemType: 'barrels', label: 'Depósito Alfandegário', desc: 'Armazém comercial onde mercadores descarregam cargas do East Blue.' },
// Comentário do código: observação para leitores, não é executado.
            // Lado Direito (9 lojas)
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 1045, w: 345, h: 185, side: 'right', roof: '#1e3a8a', awning: '#1d4ed8', itemType: 'barrels', label: 'Taverna Gold Roger', desc: 'A famosa taverna do Raoul, onde o Rei dos Piratas brindou antes de partir.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 1255, w: 345, h: 185, side: 'right', roof: '#075985', awning: '#0369a1', itemType: 'books', label: 'Cartografia & Log Pose', desc: 'Mapas náuticos detalhados e bússolas especiais da Grand Line.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 1465, w: 345, h: 185, side: 'right', roof: '#7c2d12', awning: '#c2410c', itemType: 'barrels', label: 'Oficina de Reparos Navais', desc: 'Madeira Adam tratada, velas reforçadas e ferramentas de carpintaria.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 1675, w: 345, h: 185, side: 'right', roof: '#172554', awning: '#1e40af', itemType: 'swords', label: 'Posto da Marinha', desc: 'Guarnição avançada do Capitão Smoker vigiando a saída para o porto.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 1885, w: 345, h: 185, side: 'right', roof: '#854d0e', awning: '#ca8a04', itemType: 'potions', label: 'Joalheria & Tesouros', desc: 'Relógios de bolso, lunetas douradas e relíquias de todo o East Blue.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 2095, w: 345, h: 185, side: 'right', roof: '#166534', awning: '#15803d', itemType: 'food', label: 'Restaurante Brisa do Mar', desc: 'Frutos do mar grelhados servidos de frente para o Cais Principal.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 2305, w: 345, h: 185, side: 'right', roof: '#831843', awning: '#be185d', itemType: 'clothes', label: 'Galeria de Arte & Música', desc: 'Instrumentos musicais, violinos e pinturas de todas as ilhas.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 2515, w: 345, h: 185, side: 'right', roof: '#3f6212', awning: '#4d7c0f', itemType: 'potions', label: 'Empório de Especiarias', desc: 'Temperos raros, chás aromáticos e conservas para longas travessias.' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            { x: 1100, y: 2725, w: 345, h: 185, side: 'right', roof: '#0f172a', awning: '#1e293b', itemType: 'books', label: 'Capitania dos Portos', desc: 'Controle de atracação e permissões de saída para a Reverse Mountain.' }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
        ];

// Comentário do código: observação para leitores, não é executado.
        // 16 NPCs com movimentação autônoma pela Praça, Avenida Estreita e Porto
// Declara 'npcsData' como variável (const); a linha também informa seu valor inicial/expressão.
        const npcsData = [
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'smoker',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Capitão Smoker',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Marinha • Base de Loguetown',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🚬',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 780, y: 530,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#f8fafc', pants: '#1e293b', hair: '#e2e8f0', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 62, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 1.8,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 430, maxX: 1460, minY: 495, maxY: 880 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                    'Hmph... Um oficial do Exército Revolucionário observando a Praça de Execução?',
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Não cause tumulto na cidade ou a Marinha vai cercar todo o porto.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'tashigi',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Sargento Tashigi',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Espadachim da Marinha',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '👓',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 845, y: 1150,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#15803d', pants: '#1e293b', hair: '#1e293b', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 68, walkCycle: 0, dirX: 0, dirY: 1, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 760, maxY: 1850 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                    'Acabei de visitar a loja Espadas Ipponmatsu! Há lâminas lendárias lá dentro.',
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Continue seguindo pela avenida de ladrilhos até o sul para ver o Going Merry atracado!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'raoul',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Raoul',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Dono da Taverna Gold Roger',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🍺',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1055, y: 1160,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#0284c7', pants: '#1e293b', hair: '#94a3b8',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 52, walkCycle: 0, dirX: 0, dirY: -1, moveTimer: 2.2,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 970, maxY: 1650 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Bem-vindo à Taverna Gold Roger! Eu vi o próprio Rei dos Piratas sorrir naquela torre.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'citizen_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Moradora de Loguetown',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Cidadã',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '👗',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 860, y: 1560,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#9333ea', pants: '#1e293b', hair: '#ec4899',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 72, walkCycle: 0, dirX: 0, dirY: 1, moveTimer: 2.4,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1050, maxY: 2350 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Loguetown é conhecida como a cidade do começo e do fim! Todo pirata passa por aqui.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'baker',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Mestre Padeiro',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Padaria & Carne Assada',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🥖',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 845, y: 1785,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#fef3c7', pants: '#78350f', hair: '#f59e0b',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 56, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 1.9,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1350, maxY: 2250 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Carne assada e pão quentinho saindo agora! Um garoto de chapéu de palha quase devorou o estoque todo!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'merchant',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Mercador da Praça',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Barraca da Praça',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🎪',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1265, y: 690,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#d97706', pants: '#1e293b', hair: '#78350f',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 58, walkCycle: 0, dirX: -1, dirY: 0, moveTimer: 2.1,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 430, maxX: 1470, minY: 500, maxY: 890 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Bússolas, mapas e réplicas de cartazes de procura! Aproveite a vista da praça.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'harbor_master',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Mestre do Cais',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Porto de Loguetown',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '⛵',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1035, y: 2915,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#0f766e', pants: '#1e293b', hair: '#334155', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 64, walkCycle: 0, dirX: -1, dirY: 0, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 460, maxX: 1440, minY: 2885, maxY: 2938 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'O Going Merry está logo ali no cais! Suba pela prancha central de madeira e siga pelo corredor até a cabine na popa.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'marine_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Soldado da Marinha',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Patrulha da Praça',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '⚓',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1120, y: 520,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#f8fafc', pants: '#1d4ed8', hair: '#475569', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 74, walkCycle: 0, dirX: 0, dirY: 1, moveTimer: 2.1,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 440, maxX: 1480, minY: 480, maxY: 890 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Mantenha distância da Plataforma de Execução! Ordens diretas do Quartel-General.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'marine_2',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Sentinela do Portão',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Guarda de Loguetown',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🛡️',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 890, y: 840,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#f8fafc', pants: '#1d4ed8', hair: '#1e293b', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 66, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 1.9,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 520, maxX: 1380, minY: 750, maxY: 1180 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Os muros da entrada de Loguetown foram reforçados para controlar o fluxo de piratas vindos do East Blue.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'traveler_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Navegador Viajante',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Explorador',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🧭',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1040, y: 1380,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#0369a1', pants: '#334155', hair: '#b45309',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 68, walkCycle: 0, dirX: 0, dirY: 1, moveTimer: 2.3,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 980, maxY: 2150 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Comprei um mapa atualizado na Cartografia & Log Pose. A corrente para a Reverse Mountain está forte hoje!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'citizen_2',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Comerciante Local',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Cidadão de Loguetown',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🎩',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 940, y: 1980,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#b91c1c', pants: '#1e293b', hair: '#713f12',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 64, walkCycle: 0, dirX: 0, dirY: -1, moveTimer: 2.2,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1450, maxY: 2650 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'As lojas desta avenida sempre ficam lotadas quando novos bandos chegam antes da Grand Line.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'citizen_3',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Jovem Aprendiz',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Ferreiro',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🔨',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 860, y: 2580,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#a16207', pants: '#1e293b', hair: '#0f172a',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 75, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 1.8,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 2050, maxY: 2920 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Estamos forjando novas âncoras para os navios atracados no cais sul!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'musician',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Violinista de Rua',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Artista',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🎻',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1050, y: 2380,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#be185d', pants: '#1e293b', hair: '#fde047',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 50, walkCycle: 0, dirX: 0, dirY: 1, moveTimer: 2.1,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1850, maxY: 2880 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'A música dos mares sempre acompanha os corações livres!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'plaza_elder',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Ancião da Praça',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Testemunha Histórica',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '👴',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 680, y: 740,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#475569', pants: '#1e293b', hair: '#f1f5f9',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 45, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 2.6,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 430, maxX: 1460, minY: 510, maxY: 890 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Eu estava bem aqui na praça há 22 anos quando Gol D. Roger mudou o destino do mundo inteiro.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'sailor_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Marinheiro Mercante',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Tripulante',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '⚓',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 860, y: 2915,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#1d4ed8', pants: '#f8fafc', hair: '#78350f', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 62, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 470, maxX: 1430, minY: 2885, maxY: 2938 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Aquele navio com cabeça de carneiro é o Going Merry! Um belo barco.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'chef_2',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Cozinheiro do Porto',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Restaurante Brisa do Mar',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🍳',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1045, y: 2160,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#ffffff', pants: '#1e293b', hair: '#334155',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 58, walkCycle: 0, dirX: -1, dirY: 0, moveTimer: 1.9,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1750, maxY: 2750 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Peixe fresco pescado agora mesmo no porto de Loguetown!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'plaza_lady_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Dama de Loguetown',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Moradora',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '👒',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 540, y: 630,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#e11d48', pants: '#1e293b', hair: '#fde047',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 60, walkCycle: 0, dirX: 1, dirY: 1, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 410, maxX: 1490, minY: 480, maxY: 890 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'O clima está perfeito hoje na Praça de Execução, mas a Marinha está em alerta máximo!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'plaza_kid_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Garoto Admirador',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Morador Jovem',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '👦',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1180, y: 780,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#2563eb', pants: '#1e293b', hair: '#78350f',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 82, walkCycle: 0, dirX: -1, dirY: 0, moveTimer: 1.5,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 440, maxX: 1480, minY: 520, maxY: 900 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Um dia eu também vou navegar até a Grand Line e encontrar o One Piece!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'marine_3',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Oficial da Marinha',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Ronda da Avenida',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🎖️',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 910, y: 1280,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#f8fafc', pants: '#1e293b', hair: '#334155', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 68, walkCycle: 0, dirX: 0, dirY: 1, moveTimer: 2.1,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 950, maxY: 2450 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Estamos patrulhando todas as 18 lojas da avenida até o cais sul.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'merchant_2',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Mercador de Especiarias',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Comerciante',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🧺',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1020, y: 2540,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#65a30d', pants: '#3f1d09', hair: '#1e293b',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 55, walkCycle: 0, dirX: -1, dirY: 1, moveTimer: 2.2,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 2150, maxY: 2910 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Chás aromáticos e conservas do East Blue para viagens longas!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'dock_worker_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Estivador do Porto',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Cais Principal',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '📦',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 640, y: 2918,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#ea580c', pants: '#1e293b', hair: '#451a03',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 64, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 1.8,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 450, maxX: 1450, minY: 2888, maxY: 2938 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Acabamos de abastecer o depósito do porto com suprimentos frescos.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'dock_worker_2',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Carpinteiro Naval',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Estaleiro de Loguetown',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🪚',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1270, y: 2912,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#0284c7', pants: '#1e293b', hair: '#f59e0b',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 60, walkCycle: 0, dirX: -1, dirY: 0, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 480, maxX: 1450, minY: 2888, maxY: 2938 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Aquele navio caravela com figura de carneiro está em perfeitas condições para zarpar!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'bard_plaza',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Trovador do East Blue',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Viajante',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🎶',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 740, y: 610,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#7c3aed', pants: '#1e293b', hair: '#facc15',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 58, walkCycle: 0, dirX: 1, dirY: -1, moveTimer: 2.3,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 430, maxX: 1470, minY: 480, maxY: 880 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Canto sobre as lendas de Roger e os novos piratas que cruzam este portão!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'sword_fan',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Colecionador de Lâminas',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Visitante',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🗡️',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 865, y: 1120,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#991b1b', pants: '#1e293b', hair: '#0f172a',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 64, walkCycle: 0, dirX: 1, dirY: 1, moveTimer: 1.9,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 980, maxY: 1750 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'As katanas da vitrine da Espadas Ipponmatsu são verdadeiras obras de arte!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'fruit_seller',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Vendedora de Tangerinas',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Mercado de Tangerinas',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🍊',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 855, y: 2180,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#f97316', pants: '#1e293b', hair: '#7c2d12',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 56, walkCycle: 0, dirX: 1, dirY: -1, moveTimer: 2.1,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1880, maxY: 2620 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Tangerinas doces e ricas em vitamina C para evitar o escorbuto em alto-mar!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'navigator_2',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Cartógrafo Aprendiz',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Cartografia & Log Pose',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🗺️',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1030, y: 1320,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#0d9488', pants: '#1e293b', hair: '#475569',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 62, walkCycle: 0, dirX: -1, dirY: 1, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1020, maxY: 1920 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Todas as rotas que saem do porto de Loguetown convergem para a Reverse Mountain.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'plaza_guard_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Tenente da Marinha',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Guarda da Praça',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '⚔️',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 620, y: 495,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#f8fafc', pants: '#1e293b', hair: '#64748b', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 64, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 1.9,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 410, maxX: 840, minY: 470, maxY: 880 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Ninguém sobe na Plataforma de Execução sem autorização do Capitão Smoker!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'plaza_guard_2',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Cabo da Marinha',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Vigilância Leste',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '⚓',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1290, y: 510,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#f8fafc', pants: '#1d4ed8', hair: '#1e293b', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 66, walkCycle: 0, dirX: -1, dirY: 1, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 1060, maxX: 1490, minY: 470, maxY: 880 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'O movimento de navios vindos de todo o East Blue está intenso hoje.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'plaza_citizen_3',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Historiador de Loguetown',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Pesquisador',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '📜',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 960, y: 690,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#7c2d12', pants: '#1e293b', hair: '#cbd5e1',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 52, walkCycle: 0, dirX: 1, dirY: -1, moveTimer: 2.4,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 520, maxX: 1380, minY: 540, maxY: 890 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Cada pedra desta praça guarda a memória do dia em que Roger proclamou a existência do One Piece.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'plaza_citizen_4',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Florista da Praça',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Moradora',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🌻',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 470, y: 790,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#eab308', pants: '#1e293b', hair: '#b45309',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 58, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 2.1,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 410, maxX: 1050, minY: 640, maxY: 890 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'As flores da praça desabrocham com a brisa que sopra direto do porto!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'ave_shopper_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Aventureiro Novato',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Caçador de Recompensas',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🤠',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 890, y: 1480,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#15803d', pants: '#3f1d09', hair: '#78350f',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 74, walkCycle: 0, dirX: 0, dirY: 1, moveTimer: 1.7,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1020, maxY: 2450 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Estou comprando suprimentos na avenida antes de tentar a sorte na Grand Line!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'ave_shopper_2',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Alfaiate Aprendiz',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Alfaiataria East Blue',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🧵',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 850, y: 1510,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#7e22ce', pants: '#1e293b', hair: '#facc15',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 60, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1200, maxY: 2050 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Essa sua cartola e sobreturo têm um corte impecável!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'ave_shopper_3',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Relojoeiro',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Joalheria & Tesouros',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🕰️',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1045, y: 1920,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#ca8a04', pants: '#1e293b', hair: '#e2e8f0',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 54, walkCycle: 0, dirX: -1, dirY: 1, moveTimer: 2.2,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1550, maxY: 2480 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Temos lunetas de alcance longo e bússolas calibradas para navegar sob tempestades.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'ave_marine_4',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Patrulheiro do Sul',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Marinha',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🛡️',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 950, y: 2680,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#f8fafc', pants: '#1d4ed8', hair: '#0f172a', hasCap: true,
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 70, walkCycle: 0, dirX: 0, dirY: -1, moveTimer: 1.9,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 825, maxX: 1075, minY: 1950, maxY: 2910 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Fique atento ao redor da Capitania dos Portos, estamos inspecionando todas as embarcações.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'dock_fisher_1',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Pescador do Cais',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Porto de Loguetown',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🎣',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 540, y: 2920,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#0369a1', pants: '#1e293b', hair: '#94a3b8',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 50, walkCycle: 0, dirX: 1, dirY: 0, moveTimer: 2.5,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 450, maxX: 900, minY: 2892, maxY: 2938 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Os peixes do East Blue adoram nadar perto do casco daquele navio de cabeça de ovelha!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
            {
// Define o campo/propriedade 'id' com o valor à direita.
                id: 'dock_merchant_3',
// Define o campo/propriedade 'name' com o valor à direita.
                name: 'Mercador Marítimo',
// Define o campo/propriedade 'role' com o valor à direita.
                role: 'Cais Leste',
// Define o campo/propriedade 'avatar' com o valor à direita.
                avatar: '🧭',
// Define o campo/propriedade 'x' com o valor à direita.
                x: 1360, y: 2916,
// Define o campo/propriedade 'shirt' com o valor à direita.
                shirt: '#b91c1c', pants: '#1e293b', hair: '#334155',
// Define o campo/propriedade 'speed' com o valor à direita.
                speed: 62, walkCycle: 0, dirX: -1, dirY: 0, moveTimer: 2.0,
// Define o campo/propriedade 'bounds' com o valor à direita.
                bounds: { minX: 1010, maxX: 1460, minY: 2892, maxY: 2938 },
// Define o campo/propriedade 'dialogues' com o valor à direita.
                dialogues: [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    'Acabei de atracar vindo das Ilhas Conomi. Loguetown está mais movimentada do que nunca!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                ]
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
        ];

// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Comentário do código: observação para leitores, não é executado.
        // 2. DESENHO DO OVERWORLD 2D REALISTA E QUADRADO COM PERSPECTIVA 2.5D
// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Comentário do código: observação para leitores, não é executado.
        // Função auxiliar para desenhar cerca branca EM PÉ (vertical 2.5D com postes, corrimão e sombra)
// Declara a função 'drawUprightWhiteFence' com parâmetros x1, x2, baseY, height = 26, postStep = 16; bloco seguinte contém o procedimento.
        function drawUprightWhiteFence(x1, x2, baseY, height = 26, postStep = 16) {
// Declara 'w' como variável (const); a linha também informa seu valor inicial/expressão.
            const w = x2 - x1;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (w <= 0) return;

// Comentário do código: observação para leitores, não é executado.
            // Sombra projetada da cerca no convés
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(28, 12, 3, 0.34)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(x1, baseY - 3, w, 7);

// Comentário do código: observação para leitores, não é executado.
            // Postes verticais em pé
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let px = x1; px <= x2 - 5; px += postStep) {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(px, baseY - height, 5, height);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(px, baseY - height, 5, height);
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(x2 - 5, baseY - height, 5, height);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(x2 - 5, baseY - height, 5, height);

// Comentário do código: observação para leitores, não é executado.
            // Travessa horizontal inferior e corrimão superior em pé
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#e2e8f0';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(x1 - 2, baseY - 8, w + 4, 5);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(x1 - 2, baseY - 8, w + 4, 5);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#ffffff';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(x1 - 2, baseY - height, w + 4, 6);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(x1 - 2, baseY - height, w + 4, 6);
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // Going Merry Completo no Cais Sul (Base, Convés, Cerca em Pé, Cabeça Maior e Mais Alta, Casinha com Corredor)
// Declara a função 'drawGoingMerry2D' com parâmetros camX, camY; bloco seguinte contém o procedimento.
        function drawGoingMerry2D(camX, camY) {
// Declara 'cx' como variável (const); a linha também informa seu valor inicial/expressão.
            const cx = 950 - camX;
// Declara 'dockEdgeY' como variável (const); a linha também informa seu valor inicial/expressão.
            const dockEdgeY = 2947 - camY;

// Comentário do código: observação para leitores, não é executado.
            // Placa no cais antes da prancha
// Declara 'signX' como variável (const); a linha também informa seu valor inicial/expressão.
            const signX = cx - 225;
// Declara 'signY' como variável (const); a linha também informa seu valor inicial/expressão.
            const signY = dockEdgeY - 58;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#5c2804';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(signX + 74, signY + 26, 10, 26);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#b45309';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#3f1d09';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(signX, signY, 158, 28);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(signX, signY, 158, 28);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#fef3c7';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.font = '800 10px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.textAlign = 'center';
// Renderiza texto no canvas nas coordenadas especificadas.
            ctx.fillText('CAIS PRINCIPAL • GOING MERRY', signX + 79, signY + 18);

// Comentário do código: observação para leitores, não é executado.
            // Prancha de Embarque de Madeira (x: 920..980, y: 2945..3130)
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#92400e';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#eab308';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - 30, dockEdgeY - 2, 60, 185);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx - 30, dockEdgeY - 2, 60, 185);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#451a03';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let py = dockEdgeY + 14; py < dockEdgeY + 176; py += 16) {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(cx - 28, py);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(cx + 28, py);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Declara 'shipY' como variável (const); a linha também informa seu valor inicial/expressão.
            const shipY = dockEdgeY + 175;
// Declara 'hullLeft' como variável (const); a linha também informa seu valor inicial/expressão.
            const hullLeft = cx - 375;
// Declara 'hullRight' como variável (const); a linha também informa seu valor inicial/expressão.
            const hullRight = cx + 385;

// Comentário do código: observação para leitores, não é executado.
            // Sombra na água e espuma sob o casco
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(7, 89, 133, 0.55)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(cx, shipY + 202, 395, 28, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#e0f2fe';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(cx, shipY + 204, 382, 25, 0, 0.08, Math.PI - 0.08);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Pescoço da figura de proa desenhado ATRÁS do casco e da faixa branca do navio
// Declara 'headX' como variável (const); a linha também informa seu valor inicial/expressão.
            const headX = hullLeft - 36;
// Declara 'headY' como variável (const); a linha também informa seu valor inicial/expressão.
            const headY = shipY - 18;
// Declara 'neckGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const neckGrad = ctx.createLinearGradient(headX, headY, hullLeft + 34, shipY + 170);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            neckGrad.addColorStop(0, '#ffffff');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            neckGrad.addColorStop(0.65, '#f1f5f9');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            neckGrad.addColorStop(1, '#cbd5e1');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = neckGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(hullLeft + 38, shipY + 172);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(hullLeft - 14, shipY + 114, headX - 6, headY + 32);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(headX + 34, headY + 24);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(hullLeft + 18, shipY + 92, hullLeft + 26, shipY + 124);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Casco principal de madeira em perspectiva 2.5D
// Declara 'hullGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const hullGrad = ctx.createLinearGradient(0, shipY + 114, 0, shipY + 204);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hullGrad.addColorStop(0, '#9a4409');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hullGrad.addColorStop(0.55, '#78350f');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hullGrad.addColorStop(1, '#451a03');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = hullGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(hullLeft + 6, shipY + 114);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullRight - 6, shipY + 114);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(hullRight - 14, shipY + 176, hullRight - 46, shipY + 202);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullLeft + 52, shipY + 202);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(hullLeft + 14, shipY + 176, hullLeft + 6, shipY + 114);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Tábuas horizontais do costado do casco
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Percorre cada elemento da coleção e executa callback para ele.
            [134, 156, 178, 194].forEach((offY, idx) => {
// Declara 'inset' como variável (const); a linha também informa seu valor inicial/expressão.
                const inset = idx * 8;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(hullLeft + 8 + inset, shipY + offY);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(hullRight - 8 - inset, shipY + offY);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Faixa branca estrutural curva e cinta cinza rebitada com portinholas
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#334155';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#0f172a';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(hullLeft + 52, shipY + 135, hullRight - hullLeft - 96, 20);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(hullLeft + 52, shipY + 135, hullRight - hullLeft - 96, 20);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(hullLeft + 16, shipY + 106);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(hullLeft + 38, shipY + 144, hullLeft + 76, shipY + 144);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullRight - 52, shipY + 144);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullRight - 52, shipY + 153);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullLeft + 74, shipY + 153);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(hullLeft + 30, shipY + 153, hullLeft + 10, shipY + 114);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Portinholas de canhão e medalhões brancos na faixa lateral
// Percorre cada elemento da coleção e executa callback para ele.
            [hullLeft + 118, hullLeft + 235, cx + 65, cx + 185].forEach((px, idx) => {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (idx < 2) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#1e293b';
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = '#0f172a';
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(px - 15, shipY + 133, 30, 26);
// Desenha contorno retangular no canvas.
                    ctx.strokeRect(px - 15, shipY + 133, 30, 26);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#475569';
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                    ctx.arc(px, shipY + 146, 8, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                    ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#0f172a';
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                    ctx.arc(px, shipY + 146, 4.5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                    ctx.fill();
// Fecha o bloco/objeto iniciado anteriormente.
                } else {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#f8fafc';
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = 2.5;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                    ctx.arc(px, shipY + 146, 13, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                    ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Piso amplo do Convés em perspectiva 2.5D com gradiente de madeira
// Declara 'deckGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const deckGrad = ctx.createLinearGradient(0, shipY - 6, 0, shipY + 118);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            deckGrad.addColorStop(0, '#9a4409');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            deckGrad.addColorStop(0.5, '#b45309');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            deckGrad.addColorStop(1, '#c25e0c');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = deckGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(hullLeft + 12, shipY - 6);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullRight - 12, shipY - 6);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullRight - 6, shipY + 118);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullLeft + 6, shipY + 118);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Tábuas longitudinais e juntas do convés com profundidade
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#5c2804';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let dy = shipY + 12; dy < shipY + 114; dy += 17) {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(hullLeft + 10, dy);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(hullRight - 10, dy);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = 'rgba(69, 26, 3, 0.45)';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.5;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let row = 0; row < 6; row++) {
// Declara 'py' como variável (const); a linha também informa seu valor inicial/expressão.
                const py = shipY + 12 + row * 17;
// Declara 'shift' como variável (const); a linha também informa seu valor inicial/expressão.
                const shift = (row % 2) * 55;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let px = hullLeft + 45 + shift; px < hullRight - 45; px += 110) {
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(px, py);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(px, py + 17);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Sombra interna da borda superior sobre o convés
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(28, 12, 3, 0.25)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(hullLeft + 12, shipY - 4, hullRight - hullLeft - 24, 10);
// Comentário do código: observação para leitores, não é executado.
            // Cerca branca EM PÉ na borda traseira esquerda (estendida até a prancha), entre a prancha e a casinha, e no canto direito da popa
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            drawUprightWhiteFence(hullLeft + 14, cx - 34, shipY - 4, 24, 15);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            drawUprightWhiteFence(cx + 34, cx + 158, shipY - 4, 24, 15);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            drawUprightWhiteFence(cx + 354, hullRight - 10, shipY - 4, 24, 10);

// Comentário do código: observação para leitores, não é executado.
            // Cerca branca EM PÉ na borda esquerda da proa (mesma cerca vertical da borda direita)
// Declara 'bowEdgeX' como variável (const); a linha também informa seu valor inicial/expressão.
            const bowEdgeX = hullLeft + 10;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(28, 12, 3, 0.35)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(bowEdgeX - 2, shipY - 2, 8, 122);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(bowEdgeX, shipY - 6, 5, 124);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(bowEdgeX, shipY - 6, 5, 124);
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let fy = shipY - 2; fy <= shipY + 110; fy += 14) {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bowEdgeX - 2, fy, 9, 5);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(bowEdgeX - 2, fy, 9, 5);
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Cerca branca EM PÉ na borda direita da popa (ao lado da casinha)
// Declara 'sternEdgeX' como variável (const); a linha também informa seu valor inicial/expressão.
            const sternEdgeX = hullRight - 14;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(28, 12, 3, 0.35)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(sternEdgeX - 2, shipY - 2, 8, 122);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(sternEdgeX, shipY - 6, 5, 124);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(sternEdgeX, shipY - 6, 5, 124);
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let fy = shipY - 2; fy <= shipY + 110; fy += 14) {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sternEdgeX - 2, fy, 9, 5);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(sternEdgeX - 2, fy, 9, 5);
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // =========================================================================
// Comentário do código: observação para leitores, não é executado.
            // FIGURA DE PROA DA OVELHA MERRY (CABEÇA ACIMA E PESCOÇO ATRÁS DO NAVIO)
// Comentário do código: observação para leitores, não é executado.
            // =========================================================================

// Comentário do código: observação para leitores, não é executado.
            // Colarinho metálico no pescoço da Merry
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#94a3b8';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(headX - 5, headY + 32);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(headX + 33, headY + 24);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(headX + 36, headY + 38);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(headX - 2, headY + 46);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Cabeça GRANDE oval da ovelha com sombreamento 2.5D
// Declara 'headGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const headGrad = ctx.createRadialGradient(headX - 14, headY - 14, 10, headX, headY, 60);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            headGrad.addColorStop(0, '#ffffff');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            headGrad.addColorStop(0.75, '#f1f5f9');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            headGrad.addColorStop(1, '#cbd5e1');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = headGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.8;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(headX, headY, 58, 45, -0.1, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Sombra suave na parte inferior do focinho
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(headX - 3, headY + 22, 46, 15, -0.08, 0, Math.PI);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Comentário do código: observação para leitores, não é executado.
            // Olho expressivo grande e brilho
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#ffffff';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#0f172a';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.8;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(headX - 20, headY - 10, 11, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#0f172a';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(headX - 21, headY - 10, 6.8, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#ffffff';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(headX - 24, headY - 13, 2.8, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Comentário do código: observação para leitores, não é executado.
            // Focinho e sorriso característico
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#334155';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(headX - 30, headY + 12, 14, 0.15, Math.PI * 0.85);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Chifre em espiral grande e texturizado
// Declara 'hornGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const hornGrad = ctx.createRadialGradient(headX + 25, headY - 16, 5, headX + 28, headY - 14, 32);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hornGrad.addColorStop(0, '#d6d3d1');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hornGrad.addColorStop(0.6, '#a8a29e');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hornGrad.addColorStop(1, '#78716c');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = hornGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#292524';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.8;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(headX + 28, headY - 15, 30, 22, -0.25, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(headX + 30, headY - 14, 14, 0.25, Math.PI * 1.75);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(headX + 31, headY - 14, 6.5, 0.5, Math.PI * 1.8);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Base inferior do mastro principal no convés (a parte aérea fica no overhead para passar por baixo)
// Declara 'mastX' como variável (const); a linha também informa seu valor inicial/expressão.
            const mastX = cx - 28;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(45, 19, 5, 0.45)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(mastX, shipY + 42, 28, 10, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Declara 'mastGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const mastGrad = ctx.createLinearGradient(mastX - 13, 0, mastX + 13, 0);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            mastGrad.addColorStop(0, '#5c2804');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            mastGrad.addColorStop(0.45, '#9a4409');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            mastGrad.addColorStop(1, '#451a03');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = mastGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mastX - 13, shipY - 40, 26, 82);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(mastX - 13, shipY - 40, 26, 82);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#475569';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mastX - 14, shipY - 30, 28, 6);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(mastX - 14, shipY - 30, 28, 6);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mastX - 14, shipY + 15, 28, 6);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(mastX - 14, shipY + 15, 28, 6);

// Comentário do código: observação para leitores, não é executado.
            // =========================================================================
// Comentário do código: observação para leitores, não é executado.
            // CABINE DA POPA (CASINHA COM CORREDOR FRONTAL, PORTA, VIGIAS, LARANJEIRAS E VELA LISTRADA)
// Comentário do código: observação para leitores, não é executado.
            // =========================================================================
// Declara 'cabX' como variável (const); a linha também informa seu valor inicial/expressão.
            const cabX = cx + 162;
// Declara 'cabY' como variável (const); a linha também informa seu valor inicial/expressão.
            const cabY = shipY - 82;
// Declara 'cabW' como variável (const); a linha também informa seu valor inicial/expressão.
            const cabW = 192;
// Declara 'cabH' como variável (const); a linha também informa seu valor inicial/expressão.
            const cabH = 128;

// Comentário do código: observação para leitores, não é executado.
            // Sombra da casinha no convés
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(28, 12, 3, 0.35)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cabX - 6, cabY + cabH - 2, cabW + 10, 12);

// Comentário do código: observação para leitores, não é executado.
            // Parede da cabine em tábuas verticais
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#6b3714';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cabX, cabY, cabW, cabH);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cabX, cabY, cabW, cabH);

// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#451a03';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.6;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let vx = cabX + 18; vx < cabX + cabW; vx += 18) {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(vx, cabY + 2);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(vx, cabY + cabH - 2);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Porta com moldura dourada e degrau de acesso ao corredor
// Declara 'doorX' como variável (const); a linha também informa seu valor inicial/expressão.
            const doorX = cabX + 24;
// Declara 'doorY' como variável (const); a linha também informa seu valor inicial/expressão.
            const doorY = cabY + 46;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#451a03';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#eab308';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.8;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(doorX, doorY, 48, 76);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(doorX, doorY, 48, 76);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#78350f';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Desenha contorno retangular no canvas.
            ctx.strokeRect(doorX + 7, doorY + 8, 34, 26);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(doorX + 7, doorY + 40, 34, 28);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#facc15';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(doorX + 39, doorY + 38, 3.8, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#92400e';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(doorX - 4, cabY + cabH - 6, 56, 8);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(doorX - 4, cabY + cabH - 6, 56, 8);

// Comentário do código: observação para leitores, não é executado.
            // Duas vigias redondas com aro dourado e reflexo
// Percorre cada elemento da coleção e executa callback para ele.
            [cabX + 108, cabX + 154].forEach((wx) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#0284c7';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#eab308';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 4;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(wx, cabY + 36, 15, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#7dd3fc';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(wx - 4, cabY + 32, 5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Balaustrada branca no terraço superior da casinha
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            drawUprightWhiteFence(cabX - 4, cabX + cabW + 4, cabY + 2, 14, 14);

// Comentário do código: observação para leitores, não é executado.
            // Mastro traseiro posicionado ATRÁS da vela listrada
// Declara 'sternMastX' como variável (const); a linha também informa seu valor inicial/expressão.
            const sternMastX = cabX + 124;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#5c2804';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(sternMastX - 6, cabY - 122, 12, 122);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(sternMastX - 6, cabY - 122, 12, 122);

// Comentário do código: observação para leitores, não é executado.
            // Bandeira verde da laranjeira no topo do mastro traseiro
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#15803d';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#052e16';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(sternMastX + 6, cabY - 118, 32, 18);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(sternMastX + 6, cabY - 118, 32, 18);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f97316';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(sternMastX + 22, cabY - 109, 5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Comentário do código: observação para leitores, não é executado.
            // Vela listrada vermelha e creme em perspectiva (na frente do mastro traseiro)
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.save();
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(cabX - 24, cabY - 34);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cabX + cabW + 36, cabY - 114);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(cabX + cabW + 48, cabY - 68, cabX + cabW + 38, cabY - 32);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(cabX + 86, cabY - 40, cabX - 24, cabY - 34);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.clip();

// Declara 'stripeCount' como variável (const); a linha também informa seu valor inicial/expressão.
            const stripeCount = 11;
// Declara 'totalW' como variável (const); a linha também informa seu valor inicial/expressão.
            const totalW = cabW + 90;
// Declara 'stripeW' como variável (const); a linha também informa seu valor inicial/expressão.
            const stripeW = totalW / stripeCount;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let i = 0; i < stripeCount; i++) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = i % 2 === 0 ? '#991b1b' : '#fef3c7';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(cabX - 30 + i * stripeW, cabY - 120, stripeW + 1, 95);
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.restore();

// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(cabX - 24, cabY - 34);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cabX + cabW + 36, cabY - 114);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(cabX + cabW + 48, cabY - 68, cabX + cabW + 38, cabY - 32);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(cabX + 86, cabY - 40, cabX - 24, cabY - 34);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Verga diagonal superior da vela listrada
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#451a03';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(cabX - 30, cabY - 32);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cabX + cabW + 42, cabY - 116);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // 5 Laranjeiras da Nami no terraço superior da casinha
// Percorre cada elemento da coleção e executa callback para ele.
            [cabX + 22, cabX + 60, cabX + 96, cabX + 132, cabX + 168].forEach((tx, idx) => {
// Declara 'r' como variável (const); a linha também informa seu valor inicial/expressão.
                const r = idx % 2 === 1 ? 21 : 18;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#451a03';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(tx - 3, cabY - 14, 6, 14);
// Declara 'treeGrad' como variável (const); a linha também informa seu valor inicial/expressão.
                const treeGrad = ctx.createRadialGradient(tx - 5, cabY - 26, 4, tx, cabY - 22, r);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                treeGrad.addColorStop(0, '#22c55e');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                treeGrad.addColorStop(1, '#14532d');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = treeGrad;
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#052e16';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(tx, cabY - 22, r, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#f97316';
// Percorre cada elemento da coleção e executa callback para ele.
                [[-6, -25], [6, -26], [0, -17], [-5, -18], [5, -18]].forEach(([ox, oy]) => {
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                    ctx.arc(tx + ox, cabY + oy, 2.6, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                    ctx.fill();
// Fecha o bloco/objeto iniciado anteriormente.
                });
// Fecha o bloco/objeto iniciado anteriormente.
            });
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // Parte aérea do Mastro Principal, Verga, Vela Dobrada e Bandeira desenhada POR CIMA dos personagens
// Declara a função 'drawGoingMerryMastOverhead' com parâmetros camX, camY; bloco seguinte contém o procedimento.
        function drawGoingMerryMastOverhead(camX, camY) {
// Declara 'cx' como variável (const); a linha também informa seu valor inicial/expressão.
            const cx = 950 - camX;
// Declara 'dockEdgeY' como variável (const); a linha também informa seu valor inicial/expressão.
            const dockEdgeY = 2947 - camY;

// Declara 'shipY' como variável (const); a linha também informa seu valor inicial/expressão.
            const shipY = dockEdgeY + 175;
// Declara 'hullLeft' como variável (const); a linha também informa seu valor inicial/expressão.
            const hullLeft = cx - 375;
// Declara 'hullRight' como variável (const); a linha também informa seu valor inicial/expressão.
            const hullRight = cx + 385;
// Declara 'mastX' como variável (const); a linha também informa seu valor inicial/expressão.
            const mastX = cx - 28;

// Comentário do código: observação para leitores, não é executado.
            // Cerca branca EM PÉ na borda frontal do convés desenhada POR CIMA para o jogador passar por trás
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            drawUprightWhiteFence(hullLeft + 14, cx - 42, shipY + 118, 28, 15);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            drawUprightWhiteFence(cx + 38, hullRight - 14, shipY + 118, 28, 15);

// Comentário do código: observação para leitores, não é executado.
            // Tronco superior do mastro
// Declara 'mastGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const mastGrad = ctx.createLinearGradient(mastX - 13, 0, mastX + 13, 0);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            mastGrad.addColorStop(0, '#5c2804');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            mastGrad.addColorStop(0.45, '#9a4409');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            mastGrad.addColorStop(1, '#451a03');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = mastGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mastX - 13, shipY - 245, 26, 205);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(mastX - 13, shipY - 245, 26, 205);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#475569';
// Percorre cada elemento da coleção e executa callback para ele.
            [-140, -85].forEach((my) => {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(mastX - 14, shipY + my, 28, 6);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(mastX - 14, shipY + my, 28, 6);
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Escadas de corda (enxárcias) em perspectiva
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = 'rgba(30, 41, 59, 0.72)';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.6;
// Percorre cada elemento da coleção e executa callback para ele.
            [-1, 1].forEach((dir) => {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(mastX + dir * 13, shipY - 190);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(mastX + dir * 78, shipY + 34);
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(mastX + dir * 20, shipY - 190);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(mastX + dir * 116, shipY + 34);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let step = 0; step <= 13; step++) {
// Declara 't' como variável (const); a linha também informa seu valor inicial/expressão.
                    const t = step / 13;
// Declara 'ry' como variável (const); a linha também informa seu valor inicial/expressão.
                    const ry = (shipY - 190) + t * 224;
// Declara 'rx1' como variável (const); a linha também informa seu valor inicial/expressão.
                    const rx1 = mastX + dir * (13 + t * 65);
// Declara 'rx2' como variável (const); a linha também informa seu valor inicial/expressão.
                    const rx2 = mastX + dir * (20 + t * 96);
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(rx1, ry);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(rx2, ry);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Cabos de sustentação (estais)
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = 'rgba(51, 65, 85, 0.75)';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.8;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mastX, shipY - 215);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(hullLeft + 10, shipY - 10);
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mastX, shipY - 205);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx + 165, shipY - 72);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Verga inclinada e Vela Principal Realista
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.save();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.translate(mastX, shipY - 178);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.rotate(-0.13);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#6b3714';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(-185, -7, 370, 13);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(-185, -7, 370, 13);

// Declara 'sailDrapeGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const sailDrapeGrad = ctx.createLinearGradient(0, 4, 0, 58);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            sailDrapeGrad.addColorStop(0, '#f8f3e6');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            sailDrapeGrad.addColorStop(0.65, '#e7dcc5');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            sailDrapeGrad.addColorStop(1, '#cbbba0');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = sailDrapeGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#44403c';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.2;

// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
            [
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [-175, -95, 28],
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [-95, 0, 48],
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [0, 95, 46],
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                [95, 178, 28]
// Percorre cada elemento da coleção e executa callback para ele.
            ].forEach(([x1, x2, sag]) => {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(x1, 6);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.quadraticCurveTo((x1 + x2) / 2, 6 + sag, x2, 6);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();

// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = 'rgba(120, 113, 108, 0.45)';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.5;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(x1 + (x2 - x1) * 0.3, 6);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.quadraticCurveTo(x1 + (x2 - x1) * 0.4, 6 + sag * 0.65, x1 + (x2 - x1) * 0.5, 6 + sag * 0.82);
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(x2 - (x2 - x1) * 0.3, 6);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.quadraticCurveTo(x2 - (x2 - x1) * 0.4, 6 + sag * 0.65, x1 + (x2 - x1) * 0.5, 6 + sag * 0.82);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#44403c';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2.2;
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#451a03';
// Percorre cada elemento da coleção e executa callback para ele.
            [-175, -95, 0, 95, 175].forEach((kx) => {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(kx - 4, -8, 8, 17);
// Fecha o bloco/objeto iniciado anteriormente.
            });
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.restore();

// Comentário do código: observação para leitores, não é executado.
            // Cesto da Gávea em perspectiva
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#78350f';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mastX - 30, shipY - 218);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mastX + 30, shipY - 218);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mastX + 24, shipY - 194);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mastX - 24, shipY - 194);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Bandeira Pirata do Luffy ondulando no topo do mastro
// Declara 'waveFlag' como variável (const); a linha também informa seu valor inicial/expressão.
            const waveFlag = Math.sin(Date.now() * 0.004) * 3;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#0f172a';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#334155';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mastX + 6, shipY - 258);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(mastX + 34, shipY - 262 + waveFlag, mastX + 60, shipY - 256 - waveFlag);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mastX + 60, shipY - 224 - waveFlag);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(mastX + 34, shipY - 230 + waveFlag, mastX + 6, shipY - 226);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#ffffff';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mastX + 22, shipY - 249);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mastX + 44, shipY - 233);
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mastX + 44, shipY - 249);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mastX + 22, shipY - 233);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#ffffff';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(mastX + 33, shipY - 241, 6.5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#eab308';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mastX + 23, shipY - 246, 20, 3);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mastX + 27, shipY - 249, 12, 3);
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // Chão 100% em ladrilhos de pedra por toda a cidade, praça, lojas e porto
// Declara a função 'drawTiledGround2D' com parâmetros camX, camY, viewW = canvas.width, viewH = canvas.height; bloco seguinte contém o procedimento.
        function drawTiledGround2D(camX, camY, viewW = canvas.width, viewH = canvas.height) {
// Declara 'tile' como variável (const); a linha também informa seu valor inicial/expressão.
            const tile = 22;
// Declara 'groundBottomY' como variável (const); a linha também informa seu valor inicial/expressão.
            const groundBottomY = 2947 - camY;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (groundBottomY > 0) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#e5eaf0';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(0, 0, viewW, Math.min(viewH, groundBottomY));

// Declara 'startX' como variável (const); a linha também informa seu valor inicial/expressão.
                const startX = Math.floor(camX / tile) * tile;
// Declara 'startY' como variável (const); a linha também informa seu valor inicial/expressão.
                const startY = Math.floor(camY / tile) * tile;

// Comentário do código: observação para leitores, não é executado.
                // Linhas de rejunte suaves e uniformes por toda a praça, avenida e calçadas
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = 'rgba(100, 116, 139, 0.22)';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.1;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let wy = startY; wy < Math.min(2947, camY + viewH + tile); wy += tile) {
// Declara 'sy' como variável (const); a linha também informa seu valor inicial/expressão.
                    const sy = wy - camY;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(0, sy);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(viewW, sy);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let wx = startX; wx < camX + viewW + tile; wx += tile) {
// Declara 'sx' como variável (const); a linha também informa seu valor inicial/expressão.
                    const sx = wx - camX;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(sx, 0);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(sx, Math.min(viewH, groundBottomY));
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Padrão geométrico realista da Praça de Execução em perspectiva (anéis de calcário e arenito dourado)
// Declara 'px' como variável (const); a linha também informa seu valor inicial/expressão.
            const px = 950 - camX;
// Declara 'py' como variável (const); a linha também informa seu valor inicial/expressão.
            const py = 575 - camY;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (py > -450 && py < viewH + 450) {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.save();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.translate(px, py);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.scale(1, 0.82);

// Comentário do código: observação para leitores, não é executado.
                // Faixas concêntricas de pedra polida e arenito dourado
// Declara 'rings' como variável (const); a linha também informa seu valor inicial/expressão.
                const rings = [
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                    { r: 384, w: 18, fill: '#cbd5e1', stroke: '#64748b' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                    { r: 280, w: 28, fill: '#e6cfa3', stroke: '#a16207' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                    { r: 162, w: 14, fill: '#cbd5e1', stroke: '#64748b' }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ];
// Percorre cada elemento da coleção e executa callback para ele.
                rings.forEach((ring) => {
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = ring.stroke;
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = ring.w + 4;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                    ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();

// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = ring.fill;
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = ring.w;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                    ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
                    // Juntas de blocos individuais ao longo de cada anel
// Declara 'segments' como variável (const); a linha também informa seu valor inicial/expressão.
                    const segments = Math.floor((2 * Math.PI * ring.r) / 34);
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = 'rgba(51, 65, 85, 0.35)';
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = 1.5;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                    for (let s = 0; s < segments; s++) {
// Declara 'a' como variável (const); a linha também informa seu valor inicial/expressão.
                        const a = (s / segments) * Math.PI * 2;
// Inicia novo caminho gráfico no canvas.
                        ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                        ctx.moveTo(Math.cos(a) * (ring.r - ring.w * 0.5), Math.sin(a) * (ring.r - ring.w * 0.5));
// Acrescenta segmento de linha ao caminho do canvas.
                        ctx.lineTo(Math.cos(a) * (ring.r + ring.w * 0.5), Math.sin(a) * (ring.r + ring.w * 0.5));
// Desenha o contorno do caminho atual do canvas.
                        ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                });

// Comentário do código: observação para leitores, não é executado.
                // Linhas radiais de juntas de pedra convergindo para a torre
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = 'rgba(71, 85, 105, 0.36)';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.6;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let a = 0; a < 24; a++) {
// Declara 'ang' como variável (const); a linha também informa seu valor inicial/expressão.
                    const ang = (a * Math.PI) / 12;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(Math.cos(ang) * 90, Math.sin(ang) * 90);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(Math.cos(ang) * 384, Math.sin(ang) * 384);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }

// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.restore();

// Comentário do código: observação para leitores, não é executado.
                // Sombra ambiente projetada pelo Castelo e pelo Muro Norte sobre o piso da praça
// Declara 'northShadow' como variável (const); a linha também informa seu valor inicial/expressão.
                const northShadow = ctx.createLinearGradient(0, 325 - camY, 0, 375 - camY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                northShadow.addColorStop(0, 'rgba(15, 23, 42, 0.24)');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                northShadow.addColorStop(1, 'rgba(15, 23, 42, 0)');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = northShadow;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(340 - camX, 325 - camY, 1220, 50);
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Passeio de pedra reforçada do Cais Sul (y: 2895..2945)
// Declara 'dockY' como variável (const); a linha também informa seu valor inicial/expressão.
            const dockY = 2895 - camY;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (dockY < viewH && dockY + 55 > 0) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#64748b';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(0, dockY, viewW, 52);
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(0, dockY);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(viewW, dockY);
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(0, dockY + 52);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(viewW, dockY + 52);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Oceano ao sul (y >= 2947)
// Declara 'seaY' como variável (const); a linha também informa seu valor inicial/expressão.
            const seaY = 2947 - camY;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (seaY < viewH) {
// Declara 'seaGrad' como variável (const); a linha também informa seu valor inicial/expressão.
                const seaGrad = ctx.createLinearGradient(0, seaY, 0, seaY + 520);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                seaGrad.addColorStop(0, '#0284c7');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                seaGrad.addColorStop(0.5, '#0369a1');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                seaGrad.addColorStop(1, '#075985');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = seaGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(0, seaY, viewW, viewH - seaY);

// Comentário do código: observação para leitores, não é executado.
                // Espuma das ondas batendo na parede do cais (fixa no mundo)
// Declara 'now' como variável (const); a linha também informa seu valor inicial/expressão.
                const now = Date.now() * 0.0022;
// Declara 'shoreFoam' como variável (const); a linha também informa seu valor inicial/expressão.
                const shoreFoam = Math.sin(now * 1.4) * 3;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(224, 242, 254, 0.55)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(0, seaY, viewW, 5 + shoreFoam);

// Comentário do código: observação para leitores, não é executado.
                // Simulação de ondas ancoradas nas coordenadas do mundo (não acompanham o jogador)
// Declara 'worldStartX' como variável (const); a linha também informa seu valor inicial/expressão.
                const worldStartX = Math.floor(camX / 180) * 180 - 180;
// Declara 'worldStartY' como variável (const); a linha também informa seu valor inicial/expressão.
                const worldStartY = Math.max(2972, Math.floor(camY / 52) * 52);

// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let worldY = worldStartY; worldY < camY + viewH + 52; worldY += 52) {
// Declara 'rowIdx' como variável (const); a linha também informa seu valor inicial/expressão.
                    const rowIdx = Math.round(worldY / 52);
// Declara 'rowShift' como variável (const); a linha também informa seu valor inicial/expressão.
                    const rowShift = (rowIdx % 2) * 90;
// Declara 'sy' como variável (const); a linha também informa seu valor inicial/expressão.
                    const sy = worldY - camY;

// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                    for (let worldX = worldStartX; worldX < camX + viewW + 180; worldX += 180) {
// Declara 'phase' como variável (const); a linha também informa seu valor inicial/expressão.
                        const phase = now + worldX * 0.015 + worldY * 0.025;
// Declara 'waveX' como variável (const); a linha também informa seu valor inicial/expressão.
                        const waveX = worldX + rowShift + Math.sin(phase) * 12 - camX;
// Declara 'waveY' como variável (const); a linha também informa seu valor inicial/expressão.
                        const waveY = sy + Math.cos(phase * 1.2) * 2.5;

// Comentário do código: observação para leitores, não é executado.
                        // Sombra sutil da ondulação
// Define a cor do contorno para as próximas formas do canvas.
                        ctx.strokeStyle = 'rgba(12, 74, 110, 0.45)';
// Configura a largura dos contornos no canvas.
                        ctx.lineWidth = 3;
// Inicia novo caminho gráfico no canvas.
                        ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                        ctx.moveTo(waveX, waveY + 4);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                        ctx.quadraticCurveTo(waveX + 20, waveY - 1, waveX + 40, waveY + 4);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                        ctx.quadraticCurveTo(waveX + 60, waveY + 9, waveX + 80, waveY + 4);
// Desenha o contorno do caminho atual do canvas.
                        ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
                        // Crista iluminada da onda
// Define a cor do contorno para as próximas formas do canvas.
                        ctx.strokeStyle = '#38bdf8';
// Configura a largura dos contornos no canvas.
                        ctx.lineWidth = 2.5;
// Inicia novo caminho gráfico no canvas.
                        ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                        ctx.moveTo(waveX, waveY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                        ctx.quadraticCurveTo(waveX + 20, waveY - 5, waveX + 40, waveY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                        ctx.quadraticCurveTo(waveX + 60, waveY + 5, waveX + 80, waveY);
// Desenha o contorno do caminho atual do canvas.
                        ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
                        // Brilho de espuma na crista
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                        ctx.fillStyle = 'rgba(224, 242, 254, 0.75)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                        ctx.fillRect(waveX + 14, waveY - 3, 14, 2);
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // Prédios e casas residenciais maiores ao redor do Castelo e da Praça com detalhes arquitetônicos
// Declara a função 'drawSurroundingBuildings2D' com parâmetros camX, camY; bloco seguinte contém o procedimento.
        function drawSurroundingBuildings2D(camX, camY) {
// Declara 'buildings' como variável (const); a linha também informa seu valor inicial/expressão.
            const buildings = [
// Comentário do código: observação para leitores, não é executado.
                // Casas/Prédios flanqueando o Castelo no topo (maiores)
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 35, y: 18, w: 305, h: 315, wall: '#e7dec8', roof: '#475569', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1560, y: 18, w: 305, h: 315, wall: '#e5d8b0', roof: '#7c2d12', floors: 3 },
// Comentário do código: observação para leitores, não é executado.
                // Prédios residenciais na lateral esquerda da praça
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 35, y: 360, w: 315, h: 230, wall: '#efe6d5', roof: '#1e3a8a', floors: 2 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 35, y: 620, w: 315, h: 230, wall: '#e6dcc8', roof: '#14532d', floors: 2 },
// Comentário do código: observação para leitores, não é executado.
                // Prédios residenciais na lateral direita da praça
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1550, y: 360, w: 315, h: 230, wall: '#efe6d5', roof: '#7f1d1d', floors: 2 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1550, y: 620, w: 315, h: 230, wall: '#e6dcc8', roof: '#115e59', floors: 2 },
// Comentário do código: observação para leitores, não é executado.
                // Casas e prédios maiores atrás das lojas ao longo da avenida
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 45, y: 1045, w: 365, h: 255, wall: '#ede4d3', roof: '#334155', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 45, y: 1345, w: 365, h: 255, wall: '#e5dcc5', roof: '#7c2d12', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 45, y: 1645, w: 365, h: 255, wall: '#f2eadb', roof: '#1e3a8a', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 45, y: 1945, w: 365, h: 255, wall: '#ede4d3', roof: '#14532d', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 45, y: 2245, w: 365, h: 255, wall: '#e5dcc5', roof: '#581c87', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 45, y: 2545, w: 365, h: 255, wall: '#f2eadb', roof: '#7f1d1d', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1490, y: 1045, w: 365, h: 255, wall: '#ede4d3', roof: '#14532d', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1490, y: 1345, w: 365, h: 255, wall: '#e5dcc5', roof: '#7f1d1d', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1490, y: 1645, w: 365, h: 255, wall: '#f2eadb', roof: '#475569', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1490, y: 1945, w: 365, h: 255, wall: '#ede4d3', roof: '#1e3a8a', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1490, y: 2245, w: 365, h: 255, wall: '#e5dcc5', roof: '#7c2d12', floors: 3 },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 1490, y: 2545, w: 365, h: 255, wall: '#f2eadb', roof: '#115e59', floors: 3 }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ];

// Percorre cada elemento da coleção e executa callback para ele.
            buildings.forEach((b) => {
// Declara 'bx' como variável (const); a linha também informa seu valor inicial/expressão.
                const bx = b.x - camX;
// Declara 'by' como variável (const); a linha também informa seu valor inicial/expressão.
                const by = b.y - camY;

// Comentário do código: observação para leitores, não é executado.
                // Sombra projetada realista
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bx + 16, by + 18, b.w, b.h);

// Comentário do código: observação para leitores, não é executado.
                // Base de pedra (soclo)
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#94a3b8';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bx, by + b.h - 14, b.w, 14);

// Comentário do código: observação para leitores, não é executado.
                // Parede frontal quadrada
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = b.wall;
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#334155';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bx, by + 44, b.w, b.h - 58);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(bx, by + 44, b.w, b.h - 58);

// Comentário do código: observação para leitores, não é executado.
                // Pilastras laterais de canto (cunhais)
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(100, 116, 139, 0.25)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bx, by + 44, 14, b.h - 58);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bx + b.w - 14, by + 44, 14, b.h - 58);

// Comentário do código: observação para leitores, não é executado.
                // Telhado em perspectiva trapezoidal com telhas
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = b.roof;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(bx - 10, by + 44);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(bx + 18, by);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(bx + b.w - 18, by);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(bx + b.w + 10, by + 44);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
                // Linhas de telhas no telhado
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.5;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let tx = bx + 24; tx < bx + b.w - 20; tx += 22) {
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(tx, by + 2);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(tx - 6, by + 42);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }

// Comentário do código: observação para leitores, não é executado.
                // Chaminé de tijolos
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#7f1d1d';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bx + b.w - 56, by - 14, 24, 26);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(bx + b.w - 56, by - 14, 24, 26);

// Comentário do código: observação para leitores, não é executado.
                // Cornija dupla
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#cbd5e1';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bx - 6, by + 44, b.w + 12, 8);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(bx - 6, by + 44, b.w + 12, 8);

// Comentário do código: observação para leitores, não é executado.
                // Janelas retangulares detalhadas com venezianas, verga e peitoril
// Declara 'cols' como variável (const); a linha também informa seu valor inicial/expressão.
                const cols = b.w > 330 ? 4 : 3;
// Declara 'winW' como variável (const); a linha também informa seu valor inicial/expressão.
                const winW = 36;
// Declara 'winH' como variável (const); a linha também informa seu valor inicial/expressão.
                const winH = 36;
// Declara 'gapX' como variável (const); a linha também informa seu valor inicial/expressão.
                const gapX = (b.w - 28 - cols * winW) / (cols + 1);
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let f = 0; f < b.floors; f++) {
// Declara 'wy' como variável (const); a linha também informa seu valor inicial/expressão.
                    const wy = by + 64 + f * 52;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (wy + winH > by + b.h - 56) break;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (f > 0) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                        ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                        ctx.fillRect(bx + 2, wy - 10, b.w - 4, 4);
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                    for (let c = 0; c < cols; c++) {
// Declara 'wx' como variável (const); a linha também informa seu valor inicial/expressão.
                        const wx = bx + 14 + gapX + c * (winW + gapX);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                        ctx.fillStyle = b.roof;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                        ctx.fillRect(wx - 6, wy, 5, winH);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                        ctx.fillRect(wx + winW + 1, wy, 5, winH);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                        ctx.fillStyle = '#7dd3fc';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                        ctx.fillRect(wx, wy, winW, winH);
// Define a cor do contorno para as próximas formas do canvas.
                        ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                        ctx.lineWidth = 2;
// Desenha contorno retangular no canvas.
                        ctx.strokeRect(wx, wy, winW, winH);

// Inicia novo caminho gráfico no canvas.
                        ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                        ctx.moveTo(wx + winW / 2, wy);
// Acrescenta segmento de linha ao caminho do canvas.
                        ctx.lineTo(wx + winW / 2, wy + winH);
// Move o ponto atual do caminho do canvas sem traçar linha.
                        ctx.moveTo(wx, wy + winH / 2);
// Acrescenta segmento de linha ao caminho do canvas.
                        ctx.lineTo(wx + winW, wy + winH / 2);
// Desenha o contorno do caminho atual do canvas.
                        ctx.stroke();

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                        ctx.fillStyle = '#cbd5e1';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                        ctx.fillRect(wx - 4, wy + winH, winW + 8, 5);
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                }

// Comentário do código: observação para leitores, não é executado.
                // Porta dupla com moldura de pedra no térreo
// Declara 'doorW' como variável (const); a linha também informa seu valor inicial/expressão.
                const doorW = 48;
// Declara 'doorH' como variável (const); a linha também informa seu valor inicial/expressão.
                const doorH = 52;
// Declara 'dx' como variável (const); a linha também informa seu valor inicial/expressão.
                const dx = bx + b.w / 2 - doorW / 2;
// Declara 'dy' como variável (const); a linha também informa seu valor inicial/expressão.
                const dy = by + b.h - doorH;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#cbd5e1';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(dx - 5, dy - 5, doorW + 10, doorH + 5);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#5c2804';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(dx, dy, doorW, doorH);
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2;
// Desenha contorno retangular no canvas.
                ctx.strokeRect(dx, dy, doorW, doorH);
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(dx + doorW / 2, dy);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(dx + doorW / 2, dy + doorH);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            });
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'drawPalaceAndExecutionTower' com parâmetros camX, camY; bloco seguinte contém o procedimento.
        function drawPalaceAndExecutionTower(camX, camY) {
// Declara 'cx' como variável (const); a linha também informa seu valor inicial/expressão.
            const cx = 950 - camX;
// Declara 'topY' como variável (const); a linha também informa seu valor inicial/expressão.
            const topY = 16 - camY;

// Comentário do código: observação para leitores, não é executado.
            // Castelo / Palácio de Loguetown monumental com detalhes arquitetônicos precisos
// Declara 'palW' como variável (const); a linha também informa seu valor inicial/expressão.
            const palW = 1180;
// Declara 'palH' como variável (const); a linha também informa seu valor inicial/expressão.
            const palH = 315;

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - palW / 2 + 18, topY + 20, palW, palH);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f5efe6';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#475569';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - palW / 2, topY + 28, palW, palH - 28);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx - palW / 2, topY + 28, palW, palH - 28);

// Comentário do código: observação para leitores, não é executado.
            // Telhado superior em perspectiva
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#cbd5e1';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(cx - palW / 2 - 12, topY + 28);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx - palW / 2 + 26, topY);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx + palW / 2 - 26, topY);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx + palW / 2 + 12, topY + 28);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Balaustrada no topo da cornija do Castelo
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#e2e8f0';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - palW / 2 - 6, topY + 28, palW + 12, 12);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx - palW / 2 - 6, topY + 28, palW + 12, 12);
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let bx = cx - palW / 2 + 8; bx < cx + palW / 2 - 8; bx += 16) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#64748b';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(bx, topY + 30, 5, 8);
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Torres laterais maiores com cúpulas nervuradas e pináculos
// Percorre cada elemento da coleção e executa callback para ele.
            [-430, 430].forEach((ox) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#eab308';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(cx + ox - 3, topY - 62, 6, 18);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(cx + ox - 12, topY - 46, 24, 6);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#334155';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#0f172a';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2.5;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(cx + ox - 76, topY + 22);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(cx + ox - 46, topY - 42);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(cx + ox + 46, topY - 42);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(cx + ox + 76, topY + 22);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();

// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#64748b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.5;
// Percorre cada elemento da coleção e executa callback para ele.
                [-24, 0, 24].forEach((rx) => {
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(cx + ox + rx * 0.6, topY - 40);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(cx + ox + rx, topY + 20);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                });
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Corpo central avançado com frontão triangular e relógio
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#faf5ed';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#475569';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - 190, topY + 12, 380, palH - 12);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx - 190, topY + 12, 380, palH - 12);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#e2e8f0';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(cx - 210, topY + 12);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx, topY - 46);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx + 210, topY + 12);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Relógio clássico do Castelo
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#ffffff';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(cx, topY - 12, 18, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(cx, topY - 12);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx, topY - 23);
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(cx, topY - 12);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx + 8, topY - 12);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Duas fileiras de janelas altas nas alas laterais do Castelo
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let row = 0; row < 2; row++) {
// Declara 'wy' como variável (const); a linha também informa seu valor inicial/expressão.
                const wy = topY + 56 + row * 84;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let wx = cx - 545; wx <= cx + 515; wx += 44) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (Math.abs(wx - cx) < 205) continue;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#7dd3fc';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(wx, wy, 26, 48);
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = '#475569';
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = 2;
// Desenha contorno retangular no canvas.
                    ctx.strokeRect(wx, wy, 26, 48);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#cbd5e1';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(wx - 3, wy + 48, 32, 5);
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Colunas estriadas clássicas na fachada central
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let colX = cx - 172; colX <= cx + 156; colX += 46) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#e2e8f0';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#64748b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(colX, topY + 34, 16, palH - 34);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(colX, topY + 34, 16, palH - 34);
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Escadaria de mármore e Torre da Plataforma de Execução de Gol D. Roger
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#cbd5e1';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#475569';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let s = 0; s < 5; s++) {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(cx - 105 - s * 8, topY + palH - 28 + s * 6, 210 + s * 16, 7);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(cx - 105 - s * 8, topY + palH - 28 + s * 6, 210 + s * 16, 7);
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Declara 'towX' como variável (const); a linha também informa seu valor inicial/expressão.
            const towX = cx;
// Declara 'towTop' como variável (const); a linha também informa seu valor inicial/expressão.
            const towTop = topY + 132;
// Declara 'towBot' como variável (const); a linha também informa seu valor inicial/expressão.
            const towBot = topY + palH + 115;

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(towX - 54, towTop + 14, 122, towBot - towTop);

// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 5;
// Desenha contorno retangular no canvas.
            ctx.strokeRect(towX - 56, towTop + 14, 112, towBot - towTop - 14);
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let ty = towTop + 14; ty < towBot - 20; ty += 36) {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(towX - 56, ty);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(towX + 56, ty + 36);
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(towX + 56, ty);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(towX - 56, ty + 36);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Tablado superior da execução
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#78350f';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(towX - 70, towTop, 140, 18);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(towX - 70, towTop, 140, 18);

// Comentário do código: observação para leitores, não é executado.
            // Placa dourada na base da torre
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#eab308';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#713f12';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(towX - 115, towBot - 8, 230, 26);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(towX - 115, towBot - 8, 230, 26);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#3f1d09';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.font = '800 10px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.textAlign = 'center';
// Renderiza texto no canvas nas coordenadas especificadas.
            ctx.fillText('EXECUÇÃO DE GOL D. ROGER', towX, towBot + 9);
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'drawPlazaProps2D' com parâmetros camX, camY; bloco seguinte contém o procedimento.
        function drawPlazaProps2D(camX, camY) {
// Comentário do código: observação para leitores, não é executado.
            // Duas fontes geométricas da praça
// Percorre cada elemento da coleção e executa callback para ele.
            [600, 1300].forEach((fx) => {
// Declara 'x' como variável (const); a linha também informa seu valor inicial/expressão.
                const x = fx - camX;
// Declara 'y' como variável (const); a linha também informa seu valor inicial/expressão.
                const y = 580 - camY;

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x - 52, y - 42, 114, 96);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#cbd5e1';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#334155';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x - 56, y - 48, 112, 96);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(x - 56, y - 48, 112, 96);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#38bdf8';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x - 44, y - 36, 88, 72);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(x - 44, y - 36, 88, 72);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#94a3b8';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x - 16, y - 16, 32, 32);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(x - 16, y - 16, 32, 32);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#e0f2fe';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x - 7, y - 7, 14, 14);
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Base e postes das duas barracas da praça (toldos desenhados acima para oclusão)
// Percorre cada elemento da coleção e executa callback para ele.
            [510, 1390].forEach((bx) => {
// Declara 'x' como variável (const); a linha também informa seu valor inicial/expressão.
                const x = bx - camX;
// Declara 'y' como variável (const); a linha também informa seu valor inicial/expressão.
                const y = 718 - camY;

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x - 46, y + 6, 102, 26);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#78350f';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#3f1d09';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x - 50, y - 2, 100, 28);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(x - 50, y - 2, 100, 28);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#5c2804';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x - 44, y - 30, 8, 28);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(x + 36, y - 30, 8, 28);
// Fecha o bloco/objeto iniciado anteriormente.
            });
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // Toldos das barracas desenhados acima dos personagens (oclusão 2.5D)
// Declara a função 'drawBoothCanopiesOverhead' com parâmetros camX, camY; bloco seguinte contém o procedimento.
        function drawBoothCanopiesOverhead(camX, camY) {
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
            [
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { bx: 510, color: '#b91c1c' },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { bx: 1390, color: '#1d4ed8' }
// Percorre cada elemento da coleção e executa callback para ele.
            ].forEach((b) => {
// Declara 'x' como variável (const); a linha também informa seu valor inicial/expressão.
                const x = b.bx - camX;
// Declara 'y' como variável (const); a linha também informa seu valor inicial/expressão.
                const y = 718 - camY;

// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let i = 0; i < 6; i++) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = i % 2 === 0 ? b.color : '#ffffff';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(x - 54 + i * 18, y - 48, 18, 20);
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#3f1d09';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2.5;
// Desenha contorno retangular no canvas.
                ctx.strokeRect(x - 54, y - 48, 108, 20);
// Fecha o bloco/objeto iniciado anteriormente.
            });
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'drawShop2D' com parâmetros shop, camX, camY; bloco seguinte contém o procedimento.
        function drawShop2D(shop, camX, camY) {
// Declara 'sx' como variável (const); a linha também informa seu valor inicial/expressão.
            const sx = shop.x - camX;
// Declara 'sy' como variável (const); a linha também informa seu valor inicial/expressão.
            const sy = shop.y - camY;

// Comentário do código: observação para leitores, não é executado.
            // Sombra projetada realista
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(sx + 10, sy + 12, shop.w, shop.h);

// Comentário do código: observação para leitores, não é executado.
            // Parede principal da loja
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f5ebd6';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#3f1d09';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(sx, sy + 32, shop.w, shop.h - 32);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(sx, sy + 32, shop.w, shop.h - 32);

// Comentário do código: observação para leitores, não é executado.
            // Telhado trapezoidal em perspectiva
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = shop.roof;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(sx - 8, sy + 32);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(sx + 14, sy);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(sx + shop.w - 14, sy);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(sx + shop.w + 8, sy + 32);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Placa com o nome da loja
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#fef3c7';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#6b3714';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(sx + 18, sy + 40, shop.w - 36, 26);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(sx + 18, sy + 40, shop.w - 36, 26);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#3f1d09';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.font = '800 12px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.textAlign = 'center';
// Renderiza texto no canvas nas coordenadas especificadas.
            ctx.fillText(shop.label, sx + shop.w / 2, sy + 57);

// Declara 'stripes' como variável (const); a linha também informa seu valor inicial/expressão.
            const stripes = 10;
// Declara 'sw' como variável (const); a linha também informa seu valor inicial/expressão.
            const sw = (shop.w - 16) / stripes;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let i = 0; i < stripes; i++) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = i % 2 === 0 ? shop.awning : '#ffffff';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx + 8 + i * sw, sy + 70, sw + 0.5, 22);
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#3f1d09';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Desenha contorno retangular no canvas.
            ctx.strokeRect(sx + 8, sy + 70, shop.w - 16, 22);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(sx + 10, sy + 92, shop.w - 20, 6);

// Declara 'doorW' como variável (const); a linha também informa seu valor inicial/expressão.
            const doorW = 56;
// Declara 'winW' como variável (const); a linha também informa seu valor inicial/expressão.
            const winW = 145;
// Declara 'doorX' como variável (const); a linha também informa seu valor inicial/expressão.
            const doorX = shop.side === 'left' ? sx + shop.w - doorW - 22 : sx + 22;
// Declara 'winX' como variável (const); a linha também informa seu valor inicial/expressão.
            const winX = shop.side === 'left' ? sx + 24 : sx + shop.w - winW - 24;

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#0f172a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(winX, sy + 104, winW, 56);

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (shop.itemType === 'swords') {
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#e2e8f0';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 3;
// Percorre cada elemento da coleção e executa callback para ele.
                [28, 72, 116].forEach((ox) => {
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(winX + ox - 8, sy + 150);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(winX + ox + 8, sy + 112);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                });
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (shop.itemType === 'barrels') {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#92400e';
// Percorre cada elemento da coleção e executa callback para ele.
                [22, 62, 102].forEach((ox) => {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(winX + ox, sy + 124, 24, 32);
// Fecha o bloco/objeto iniciado anteriormente.
                });
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (shop.itemType === 'potions') {
// Percorre cada elemento da coleção e executa callback para ele.
                ['#f43f5e', '#38bdf8', '#22c55e', '#eab308'].forEach((col, idx) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = col;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(winX + 18 + idx * 30, sy + 128, 16, 26);
// Fecha o bloco/objeto iniciado anteriormente.
                });
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (shop.itemType === 'books') {
// Percorre cada elemento da coleção e executa callback para ele.
                ['#ef4444', '#3b82f6', '#eab308', '#a855f7', '#22c55e'].forEach((col, idx) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = col;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(winX + 16 + idx * 24, sy + 122, 16, 34);
// Fecha o bloco/objeto iniciado anteriormente.
                });
// Fecha o bloco/objeto iniciado anteriormente.
            } else {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#f59e0b';
// Percorre cada elemento da coleção e executa callback para ele.
                [24, 64, 104].forEach((ox) => {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(winX + ox, sy + 128, 22, 24);
// Fecha o bloco/objeto iniciado anteriormente.
                });
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(125, 211, 252, 0.45)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(winX, sy + 104, winW, 56);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#3f1d09';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha contorno retangular no canvas.
            ctx.strokeRect(winX, sy + 104, winW, 56);

// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(winX + winW / 2, sy + 104);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(winX + winW / 2, sy + 160);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#cbd5e1';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(winX - 4, sy + 160, winW + 8, 6);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#6b3714';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(doorX, sy + 102, doorW, 82);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(doorX, sy + 102, doorW, 82);

// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(doorX + doorW / 2, sy + 102);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(doorX + doorW / 2, sy + 184);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#facc15';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(doorX + doorW / 2 - 7, sy + 142, 4, 8);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(doorX + doorW / 2 + 3, sy + 142, 4, 8);
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'drawPalmTree2D' com parâmetros wx, wy, camX, camY; bloco seguinte contém o procedimento.
        function drawPalmTree2D(wx, wy, camX, camY) {
// Declara 'px' como variável (const); a linha também informa seu valor inicial/expressão.
            const px = wx - camX;
// Declara 'py' como variável (const); a linha também informa seu valor inicial/expressão.
            const py = wy - camY;

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(px - 18, py - 4, 44, 14);

// Comentário do código: observação para leitores, não é executado.
            // Tronco em segmentos
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#78350f';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#3f1d09';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let s = 0; s < 5; s++) {
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(px - 7 + s * 1.5, py - 76 + s * 15, 14, 16);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(px - 7 + s * 1.5, py - 76 + s * 15, 14, 16);
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Folhas da palmeira
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#15803d';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#052e16';
// Declara 'fronds' como variável (const); a linha também informa seu valor inicial/expressão.
            const fronds = [
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [-48, -82, -16, -92],
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [48, -82, 16, -92],
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [-42, -62, -14, -84],
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [42, -62, 14, -84],
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                [0, -106, 0, -86]
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ];
// Percorre cada elemento da coleção e executa callback para ele.
            fronds.forEach(([x1, y1, x2, y2]) => {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(px, py - 80);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(px + x1, py + y1);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(px + x2, py + y2);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            });
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // Arco "Loguetown" quadrado com muro de entrada muito maior e mais imponente (y = 920)
// Declara a função 'drawLoguetownArchOverhead' com parâmetros camX, camY; bloco seguinte contém o procedimento.
        function drawLoguetownArchOverhead(camX, camY) {
// Declara 'cx' como variável (const); a linha também informa seu valor inicial/expressão.
            const cx = 950 - camX;
// Declara 'ay' como variável (const); a linha também informa seu valor inicial/expressão.
            const ay = 920 - camY;

// Declara 'leftWallW' como variável (const); a linha também informa seu valor inicial/expressão.
            const leftWallW = 590;
// Declara 'rightWallW' como variável (const); a linha também informa seu valor inicial/expressão.
            const rightWallW = 590;
// Declara 'wallH' como variável (const); a linha também informa seu valor inicial/expressão.
            const wallH = 88;

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - 140 - leftWallW, ay + 12, leftWallW, 38);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx + 140, ay + 12, rightWallW, 38);

// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
            [
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { wx: cx - 140 - leftWallW, ww: leftWallW },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { wx: cx + 140, ww: rightWallW }
// Percorre cada elemento da coleção e executa callback para ele.
            ].forEach((m) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#475569';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(m.wx, ay - wallH + 34, m.ww, wallH);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(m.wx, ay - wallH + 34, m.ww, wallH);

// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#334155';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.5;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let row = 0; row < 4; row++) {
// Declara 'by' como variável (const); a linha também informa seu valor inicial/expressão.
                    const by = ay - wallH + 34 + row * 22;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                    ctx.moveTo(m.wx, by);
// Acrescenta segmento de linha ao caminho do canvas.
                    ctx.lineTo(m.wx + m.ww, by);
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Declara 'offset' como variável (const); a linha também informa seu valor inicial/expressão.
                    const offset = (row % 2) * 24;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                    for (let bx = m.wx + offset; bx < m.wx + m.ww; bx += 48) {
// Inicia novo caminho gráfico no canvas.
                        ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                        ctx.moveTo(bx, by);
// Acrescenta segmento de linha ao caminho do canvas.
                        ctx.lineTo(bx, by + 22);
// Desenha o contorno do caminho atual do canvas.
                        ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                }

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#64748b';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(m.wx - 4, ay - wallH + 22, m.ww + 8, 14);
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#1e293b';
// Desenha contorno retangular no canvas.
                ctx.strokeRect(m.wx - 4, ay - wallH + 22, m.ww + 8, 14);

// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let ax = m.wx + 12; ax < m.wx + m.ww - 24; ax += 44) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#64748b';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(ax, ay - wallH + 8, 24, 14);
// Desenha contorno retangular no canvas.
                    ctx.strokeRect(ax, ay - wallH + 8, 24, 14);
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#334155';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#0f172a';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - 156, ay - 76, 30, 112);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx - 156, ay - 76, 30, 112);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx + 126, ay - 76, 30, 112);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx + 126, ay - 76, 30, 112);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#64748b';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - 162, ay - 84, 42, 10);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx - 162, ay - 84, 42, 10);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx + 120, ay - 84, 42, 10);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx + 120, ay - 84, 42, 10);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#3f1d09';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(cx - 166, ay - 46);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx, ay - 102);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx + 166, ay - 46);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx + 166, ay - 26);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx, ay - 80);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(cx - 166, ay - 26);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#365314';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1a2e05';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - 118, ay - 96, 236, 46);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(cx - 118, ay - 96, 236, 46);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#facc15';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - 112, ay - 90, 5, 5);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx + 107, ay - 90, 5, 5);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx - 112, ay - 56, 5, 5);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(cx + 107, ay - 56, 5, 5);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#fef08a';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.font = '800 19px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.textAlign = 'center';
// Renderiza texto no canvas nas coordenadas especificadas.
            ctx.fillText('Loguetown', cx, ay - 67);
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Comentário do código: observação para leitores, não é executado.
        // 3. PERSONAGENS PIXEL ART ESTILO STARDEW VALLEY (SABO & NPCS)
// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Declara a função 'drawCharacter2D' com parâmetros charData, sx, sy, walkCycle; bloco seguinte contém o procedimento.
        function drawCharacter2D(charData, sx, sy, walkCycle) {
// Declara 'bob' como variável (const); a linha também informa seu valor inicial/expressão.
            const bob = Math.sin(walkCycle) * 2.5;
// Declara 'legSwing' como variável (const); a linha também informa seu valor inicial/expressão.
            const legSwing = Math.sin(walkCycle) * 4;

// Comentário do código: observação para leitores, não é executado.
            // Sombra no chão
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.30)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(sx, sy + 4, 14, 6, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (charData.isSabo) {
// Comentário do código: observação para leitores, não é executado.
                // Cano de aço nas costas do Sabo
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#475569';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 4;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(sx - 13, sy - 34 + bob);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(sx + 14, sy - 4 + bob);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
                // Pernas e botas
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#1d4ed8';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 9, sy - 14 + legSwing * 0.4, 7, 13);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx + 2, sy - 14 - legSwing * 0.4, 7, 13);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#0f172a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 9, sy - 4 + legSwing * 0.4, 7, 5);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx + 2, sy - 4 - legSwing * 0.4, 7, 5);

// Comentário do código: observação para leitores, não é executado.
                // Sobretudo azul-marinho e lenço branco no peito
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#172554';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 12, sy - 32 + bob, 24, 19);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#ffffff';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 5, sy - 30 + bob, 10, 10);

// Comentário do código: observação para leitores, não é executado.
                // Cabeça e cabelo loiro
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#fed7aa';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 10, sy - 46 + bob, 20, 14);
// Comentário do código: observação para leitores, não é executado.
                // Cicatriz no olho esquerdo
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#dc2626';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 8, sy - 42 + bob, 5, 4);
// Comentário do código: observação para leitores, não é executado.
                // Olhos
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#0f172a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 6, sy - 41 + bob, 2, 3);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx + 4, sy - 41 + bob, 2, 3);

// Comentário do código: observação para leitores, não é executado.
                // Cabelo loiro ondulado
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#facc15';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 12, sy - 49 + bob, 24, 7);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 12, sy - 44 + bob, 4, 8);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx + 8, sy - 44 + bob, 4, 8);

// Comentário do código: observação para leitores, não é executado.
                // Cartola preta com óculos azuis
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#0f172a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 16, sy - 52 + bob, 32, 4);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 11, sy - 64 + bob, 22, 12);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#0284c7';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 11, sy - 56 + bob, 22, 3);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#38bdf8';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 9, sy - 59 + bob, 7, 5);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx + 2, sy - 59 + bob, 7, 5);
// Fecha o bloco/objeto iniciado anteriormente.
            } else {
// Comentário do código: observação para leitores, não é executado.
                // NPC genérico estilizado
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = charData.pants || '#1e293b';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 8, sy - 14 + legSwing * 0.4, 6, 13);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx + 2, sy - 14 - legSwing * 0.4, 6, 13);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = charData.shirt || '#3b82f6';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 11, sy - 31 + bob, 22, 18);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#fed7aa';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 9, sy - 45 + bob, 18, 14);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#0f172a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx - 5, sy - 40 + bob, 2, 3);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(sx + 3, sy - 40 + bob, 2, 3);

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (charData.hasCap) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#1e293b';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(sx - 10, sy - 50 + bob, 20, 6);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#f8fafc';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(sx - 9, sy - 53 + bob, 18, 4);
// Fecha o bloco/objeto iniciado anteriormente.
                } else {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = charData.hair || '#475569';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(sx - 10, sy - 49 + bob, 20, 6);
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Comentário do código: observação para leitores, não é executado.
        // 4. DESENHO DA CABINE INTERNA DO GOING MERRY E DO COMPUTADOR FOCADO
// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Declara a função 'drawCabinScene' com parâmetros ; bloco seguinte contém o procedimento.
        function drawCabinScene() {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#140c07';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(0, 0, canvas.width, canvas.height);

// Declara 'roomW' como variável (const); a linha também informa seu valor inicial/expressão.
            const roomW = 920;
// Declara 'roomH' como variável (const); a linha também informa seu valor inicial/expressão.
            const roomH = 570;
// Comentário do código: observação para leitores, não é executado.
            // Diminuir o zoom da cabine para caber com folga abaixo do HUD superior
// Declara 'availH' como variável (const); a linha também informa seu valor inicial/expressão.
            const availH = Math.max(360, canvas.height - 135);
// Declara 'availW' como variável (const); a linha também informa seu valor inicial/expressão.
            const availW = Math.max(520, canvas.width - 80);
// Declara 'cabinScale' como variável (const); a linha também informa seu valor inicial/expressão.
            const cabinScale = Math.min(0.84, availW / roomW, availH / roomH);

// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.save();
// Declara 'scaledW' como variável (const); a linha também informa seu valor inicial/expressão.
            const scaledW = roomW * cabinScale;
// Declara 'scaledH' como variável (const); a linha também informa seu valor inicial/expressão.
            const scaledH = roomH * cabinScale;
// Declara 'offsetX' como variável (const); a linha também informa seu valor inicial/expressão.
            const offsetX = Math.floor((canvas.width - scaledW) / 2);
// Declara 'offsetY' como variável (const); a linha também informa seu valor inicial/expressão.
            const offsetY = Math.floor((canvas.height - scaledH) / 2) + 34;
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.translate(offsetX, offsetY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.scale(cabinScale, cabinScale);

// Declara 'rx' como variável (const); a linha também informa seu valor inicial/expressão.
            const rx = 0;
// Declara 'ry' como variável (const); a linha também informa seu valor inicial/expressão.
            const ry = 0;

// Comentário do código: observação para leitores, não é executado.
            // Paredes creme/bege aconchegantes com gradiente de iluminação e vigas de madeira realistas
// Declara 'wallGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const wallGrad = ctx.createLinearGradient(0, ry, 0, ry + 138);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            wallGrad.addColorStop(0, '#e3d5bc');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            wallGrad.addColorStop(0.5, '#efe5d1');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            wallGrad.addColorStop(1, '#dfd0b4');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = wallGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 6;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx, ry, roomW, 138);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx, ry, roomW, 138);

// Comentário do código: observação para leitores, não é executado.
            // Rodapé e vigas verticais de madeira com relevo
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#5c2804';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx, ry + 126, roomW, 12);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#854d0e';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx, ry + 126, roomW, 3);
// Percorre cada elemento da coleção e executa callback para ele.
            [0, 225, 454, 685, 908].forEach((vx) => {
// Declara 'beamGrad' como variável (const); a linha também informa seu valor inicial/expressão.
                const beamGrad = ctx.createLinearGradient(rx + vx, 0, rx + vx + 12, 0);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                beamGrad.addColorStop(0, '#451a03');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                beamGrad.addColorStop(0.5, '#78350f');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                beamGrad.addColorStop(1, '#3f1d09');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = beamGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rx + vx, ry, 12, 138);
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Piso claro quadriculado de ladrilhos com chanfro e brilho sutil
// Declara 'floorY' como variável (const); a linha também informa seu valor inicial/expressão.
            const floorY = ry + 138;
// Declara 'floorH' como variável (const); a linha também informa seu valor inicial/expressão.
            const floorH = roomH - 138;
// Declara 'tile' como variável (const); a linha também informa seu valor inicial/expressão.
            const tile = 22;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f3efe6';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx, floorY, roomW, floorH);

// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let ty = floorY; ty < ry + roomH; ty += tile) {
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (let tx = rx; tx < rx + roomW; tx += tile) {
// Declara 'row' como variável (const); a linha também informa seu valor inicial/expressão.
                    const row = Math.floor((ty - floorY) / tile);
// Declara 'col' como variável (const); a linha também informa seu valor inicial/expressão.
                    const col = Math.floor((tx - rx) / tile);
// Declara 'tw' como variável (const); a linha também informa seu valor inicial/expressão.
                    const tw = Math.min(tile, rx + roomW - tx);
// Declara 'th' como variável (const); a linha também informa seu valor inicial/expressão.
                    const th = Math.min(tile, ry + roomH - ty);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = (row + col) % 2 === 0 ? '#f7f4ed' : '#e8e1d3';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(tx, ty, tw, th);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = 'rgba(255,255,255,0.55)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(tx + 1, ty + 1, tw - 2, 2);
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Linhas de rejunte do piso quadriculado
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.42)';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.2;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let ty = floorY; ty <= ry + roomH; ty += tile) {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(rx, ty);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(rx + roomW, ty);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let tx = rx; tx <= rx + roomW; tx += tile) {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(tx, floorY);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(tx, ry + roomH);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Sombra da parede sobre o piso
// Declara 'wallShadow' como variável (const); a linha também informa seu valor inicial/expressão.
            const wallShadow = ctx.createLinearGradient(0, floorY, 0, floorY + 24);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            wallShadow.addColorStop(0, 'rgba(45, 19, 5, 0.28)');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            wallShadow.addColorStop(1, 'rgba(45, 19, 5, 0)');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = wallShadow;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx, floorY, roomW, 24);

// Comentário do código: observação para leitores, não é executado.
            // Folhas de rascunho e bolinhas de papel espalhadas pelo piso
// Declara 'papers' como variável (const); a linha também informa seu valor inicial/expressão.
            const papers = [
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                [210, 175], [275, 220], [235, 345], [295, 425], [355, 460],
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                [565, 195], [605, 260], [545, 445], [260, 275], [595, 385]
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ];
// Percorre cada elemento da coleção e executa callback para ele.
            papers.forEach(([px, py], idx) => {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (idx % 2 === 0) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(rx + px + 2, ry + py + 2, 16, 12);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#ffffff';
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = '#94a3b8';
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = 1;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(rx + px, ry + py, 16, 12);
// Desenha contorno retangular no canvas.
                    ctx.strokeRect(rx + px, ry + py, 16, 12);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#38bdf8';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(rx + px + 3, ry + py + 3, 6, 4);
// Fecha o bloco/objeto iniciado anteriormente.
                } else {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = 'rgba(100, 116, 139, 0.25)';
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                    ctx.arc(rx + px + 2, ry + py + 2, 5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                    ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#f8fafc';
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = '#cbd5e1';
// Configura a largura dos contornos no canvas.
                    ctx.lineWidth = 1.2;
// Inicia novo caminho gráfico no canvas.
                    ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                    ctx.arc(rx + px, ry + py, 5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                    ctx.fill();
// Desenha o contorno do caminho atual do canvas.
                    ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 6;
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx, ry, roomW, roomH);

// Comentário do código: observação para leitores, não é executado.
            // Símbolo Vermelho dos Piratas do Sol no centro da parede com relevo
// Declara 'sunX' como variável (const); a linha também informa seu valor inicial/expressão.
            const sunX = rx + roomW / 2;
// Declara 'sunY' como variável (const); a linha também informa seu valor inicial/expressão.
            const sunY = ry + 66;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(sunX + 3, sunY + 3, 28, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Declara 'sunGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const sunGrad = ctx.createRadialGradient(sunX - 8, sunY - 8, 4, sunX, sunY, 36);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            sunGrad.addColorStop(0, '#ef4444');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            sunGrad.addColorStop(1, '#991b1b');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = sunGrad;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let i = 0; i < 24; i++) {
// Declara 'r' como variável (const); a linha também informa seu valor inicial/expressão.
                const r = i % 2 === 0 ? 36 : 22;
// Declara 'a' como variável (const); a linha também informa seu valor inicial/expressão.
                const a = (i * Math.PI) / 12;
// Declara 'px' como variável (const); a linha também informa seu valor inicial/expressão.
                const px = sunX + Math.cos(a) * r;
// Declara 'py' como variável (const); a linha também informa seu valor inicial/expressão.
                const py = sunY + Math.sin(a) * r;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (i === 0) ctx.moveTo(px, py);
// Abre o caminho alternativo para quando a condição anterior é falsa.
                else ctx.lineTo(px, py);
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Comentário do código: observação para leitores, não é executado.
            // Duas vigias redondas realistas com moldura de latão, parafusos e reflexo no vidro
// Percorre cada elemento da coleção e executa callback para ele.
            [rx + 295, rx + 615].forEach((wx) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(wx + 3, ry + 69, 30, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#38bdf8';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(wx, ry + 66, 28, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#0284c7';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(wx, ry + 66, 28, 0, Math.PI);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();

// Comentário do código: observação para leitores, não é executado.
                // Reflexo diagonal no vidro
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.ellipse(wx - 9, ry + 56, 10, 5, -0.6, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();

// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#ca8a04';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 6;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(wx, ry + 66, 28, 0, Math.PI * 2);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#713f12';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.5;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(wx, ry + 66, 31, 0, Math.PI * 2);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Mapa-Múndi emoldurado na parede direita
// Declara 'wMapX' como variável (const); a linha também informa seu valor inicial/expressão.
            const wMapX = rx + 712;
// Declara 'wMapY' como variável (const); a linha também informa seu valor inicial/expressão.
            const wMapY = ry + 26;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(wMapX + 4, wMapY + 4, 96, 62);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#bae6fd';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#78350f';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(wMapX, wMapY, 96, 62);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(wMapX, wMapY, 96, 62);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#4ade80';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(wMapX + 12, wMapY + 14, 22, 16);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(wMapX + 20, wMapY + 34, 14, 18);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#facc15';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(wMapX + 46, wMapY + 12, 34, 20);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#22c55e';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(wMapX + 54, wMapY + 34, 20, 16);

// Comentário do código: observação para leitores, não é executado.
            // Estante Alta de Livros com sombreamento 2.5D e lombadas detalhadas
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 28, ry + 150, 134, 14);
// Declara 'shelfGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const shelfGrad = ctx.createLinearGradient(rx + 24, ry + 54, rx + 156, ry + 152);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            shelfGrad.addColorStop(0, '#78350f');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            shelfGrad.addColorStop(1, '#451a03');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = shelfGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 24, ry + 54, 132, 98);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 24, ry + 54, 132, 98);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#2d1305';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 30, ry + 62, 120, 38);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 30, ry + 104, 120, 38);
// Declara 'bookCols' como variável (const); a linha também informa seu valor inicial/expressão.
            const bookCols = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#dc2626'];
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (let row = 0; row < 2; row++) {
// Percorre cada elemento da coleção e executa callback para ele.
                bookCols.forEach((col, i) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = col;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(rx + 34 + i * 16, ry + 66 + row * 42, 13, 34);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = 'rgba(255,255,255,0.35)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(rx + 36 + i * 16, ry + 70 + row * 42, 9, 3);
// Fecha o bloco/objeto iniciado anteriormente.
                });
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Barril cilíndrico realista ao lado da estante com pilha de jornais
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(rx + 206, ry + 156, 26, 9, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Declara 'barrelGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const barrelGrad = ctx.createLinearGradient(rx + 184, 0, rx + 228, 0);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            barrelGrad.addColorStop(0, '#5c2804');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            barrelGrad.addColorStop(0.45, '#9a4409');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            barrelGrad.addColorStop(1, '#451a03');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = barrelGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 184, ry + 106, 44, 48);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 184, ry + 106, 44, 48);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#334155';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(rx + 184, ry + 119);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(rx + 228, ry + 119);
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(rx + 184, ry + 141);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(rx + 228, ry + 141);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#475569';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 188, ry + 94, 36, 12);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 188, ry + 94, 36, 12);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#16a34a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 192, ry + 97, 10, 6);

// Comentário do código: observação para leitores, não é executado.
            // Mesa com frascos de poções de vidro com brilho + cômoda com jarro terracota
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 694, ry + 152, 198, 14);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#6b3714';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 690, ry + 96, 130, 56);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 690, ry + 96, 130, 56);
// Percorre cada elemento da coleção e executa callback para ele.
            ['#f43f5e', '#38bdf8', '#22c55e', '#c084fc'].forEach((col, idx) => {
// Declara 'px' como variável (const); a linha também informa seu valor inicial/expressão.
                const px = rx + 712 + idx * 28;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = col;
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(px, ry + 120, 9, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(px - 3, ry + 106, 6, 8);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#d97706';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(px - 2.5, ry + 103, 5, 4);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(255,255,255,0.65)';
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Define arco/círculo no caminho do canvas.
                ctx.arc(px - 3, ry + 117, 2.5, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
                ctx.fill();
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Cômoda de madeira com gavetas e jarro terracota sombreado
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#d4a373';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#5c2804';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 830, ry + 100, 62, 52);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 830, ry + 100, 62, 52);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#78350f';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.5;
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 836, ry + 106, 50, 18);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 836, ry + 128, 50, 18);
// Declara 'jugGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const jugGrad = ctx.createRadialGradient(rx + 857, ry + 82, 3, rx + 861, ry + 86, 15);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            jugGrad.addColorStop(0, '#ea580c');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            jugGrad.addColorStop(1, '#9a3412');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = jugGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#431407';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(rx + 861, ry + 86, 12, 15, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Pesos grandes de treino com brilho metálico
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(rx + 85, ry + 242, 56, 12, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Declara 'barGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const barGrad = ctx.createLinearGradient(0, ry + 202, 0, ry + 210);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            barGrad.addColorStop(0, '#f8fafc');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            barGrad.addColorStop(1, '#64748b');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = barGrad;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 36, ry + 202, 98, 8);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#1e293b';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#0f172a';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 26, ry + 184, 16, 44);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 26, ry + 184, 16, 44);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 44, ry + 190, 10, 32);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 44, ry + 190, 10, 32);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 116, ry + 190, 10, 32);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 116, ry + 190, 10, 32);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 128, ry + 184, 16, 44);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 128, ry + 184, 16, 44);

// Comentário do código: observação para leitores, não é executado.
            // Porta de saída para o Convés
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#2d1305';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#9a4409';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 4;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx, ry + 275, 24, 72);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx, ry + 275, 24, 72);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#b45309';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.font = '800 11px Inter, sans-serif';
// Atribui ou atualiza variável/estado com a expressão à direita.
            ctx.textAlign = 'left';
// Renderiza texto no canvas nas coordenadas especificadas.
            ctx.fillText('◀ CONVÉS', rx + 32, ry + 314);

// Comentário do código: observação para leitores, não é executado.
            // Caixas de carga com relevo 2.5D, mapas enrolados e jornais
// Declara 'crates' como variável (const); a linha também informa seu valor inicial/expressão.
            const crates = [
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 26, y: 365, w: 54, h: 42, hasMap: true },
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { x: 26, y: 412, w: 54, h: 42, hasNews: true }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ];
// Percorre cada elemento da coleção e executa callback para ele.
            crates.forEach((c) => {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(0,0,0,0.22)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rx + c.x + 4, ry + c.y + 4, c.w, c.h);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#d99b66';
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#78350f';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 2;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rx + c.x, ry + c.y, c.w, c.h);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(rx + c.x, ry + c.y, c.w, c.h);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = 'rgba(255,255,255,0.25)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(rx + c.x + 2, ry + c.y + 2, c.w - 4, 4);
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (c.hasMap) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#fef3c7';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(rx + c.x + 8, ry + c.y + 6, 38, 22);
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = '#dc2626';
// Desenha contorno retangular no canvas.
                    ctx.strokeRect(rx + c.x + 8, ry + c.y + 6, 38, 22);
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (c.hasNews) {
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                    ctx.fillStyle = '#ffffff';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                    ctx.fillRect(rx + c.x + 10, ry + c.y + 8, 34, 18);
// Define a cor do contorno para as próximas formas do canvas.
                    ctx.strokeStyle = '#64748b';
// Desenha contorno retangular no canvas.
                    ctx.strokeRect(rx + c.x + 10, ry + c.y + 8, 34, 18);
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Pilha alta de livros coloridos no chão com páginas detalhadas
// Declara 'stackX' como variável (const); a linha também informa seu valor inicial/expressão.
            const stackX = rx + 215;
// Declara 'stackY' como variável (const); a linha também informa seu valor inicial/expressão.
            const stackY = ry + 485;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(stackX + 18, stackY + 10, 22, 6, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Percorre cada elemento da coleção e executa callback para ele.
            ['#78350f', '#15803d', '#eab308', '#dc2626', '#1d4ed8', '#991b1b'].forEach((bcol, bi) => {
// Declara 'by' como variável (const); a linha também informa seu valor inicial/expressão.
                const by = stackY - bi * 8;
// Declara 'ox' como variável (const); a linha também informa seu valor inicial/expressão.
                const ox = (bi % 2) * 3;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = bcol;
// Define a cor do contorno para as próximas formas do canvas.
                ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
                ctx.lineWidth = 1.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(stackX + ox, by, 34, 8);
// Desenha contorno retangular no canvas.
                ctx.strokeRect(stackX + ox, by, 34, 8);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
                ctx.fillStyle = '#fef3c7';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
                ctx.fillRect(stackX + ox + 3, by + 2, 28, 3);
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Rede de descanso com trama texturizada
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(rx + 102, ry + 542, 66, 12, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#451a03';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 32, ry + 468, 6, 72);
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 166, ry + 468, 6, 72);
// Declara 'hamGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const hamGrad = ctx.createLinearGradient(0, ry + 476, 0, ry + 516);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hamGrad.addColorStop(0, '#fef3c7');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            hamGrad.addColorStop(1, '#fde68a');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = hamGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#b45309';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(rx + 35, ry + 476);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(rx + 102, ry + 524, rx + 169, ry + 476);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(rx + 102, ry + 504, rx + 35, ry + 476);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Barril deitado com caveira pirata + Violino detalhado à direita
// Declara 'sbX' como variável (const); a linha também informa seu valor inicial/expressão.
            const sbX = rx + 845;
// Declara 'sbY' como variável (const); a linha também informa seu valor inicial/expressão.
            const sbY = ry + 205;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(sbX, sbY + 26, 32, 10, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.save();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.translate(sbX, sbY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.rotate(-0.35);
// Declara 'sideBarrelGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const sideBarrelGrad = ctx.createLinearGradient(0, -18, 0, 18);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            sideBarrelGrad.addColorStop(0, '#854d0e');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            sideBarrelGrad.addColorStop(0.5, '#5c2804');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            sideBarrelGrad.addColorStop(1, '#3f1d09');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = sideBarrelGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#1e293b';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(-26, -18, 52, 36);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(-26, -18, 52, 36);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#f8fafc';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(-10, -8);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(10, 8);
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(10, -8);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(-10, 8);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(0, -2, 6, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.restore();

// Comentário do código: observação para leitores, não é executado.
            // Violino envernizado com cordas e queixeira
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.26)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(rx + 768, ry + 258, 26, 8, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Declara 'vioGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const vioGrad = ctx.createRadialGradient(rx + 764, ry + 228, 3, rx + 768, ry + 232, 20);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            vioGrad.addColorStop(0, '#d97706');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            vioGrad.addColorStop(1, '#78350f');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = vioGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#451a03';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(rx + 768, ry + 232, 14, 19, 0.2, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 770, ry + 194, 5, 24);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#fef3c7';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(rx + 772, ry + 195);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(rx + 766, ry + 244);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Tapete vermelho oval com borda dourada no centro
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#7f1d1d';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#eab308';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 4;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(rx + 455, ry + 315, 180, 90, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Mesa central com profundidade 3D e textura de madeira
// Declara 'mtX' como variável (const); a linha também informa seu valor inicial/expressão.
            const mtX = rx + 345;
// Declara 'mtY' como variável (const); a linha também informa seu valor inicial/expressão.
            const mtY = ry + 245;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.32)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mtX + 12, mtY + 86, 210, 22);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#451a03';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mtX + 14, mtY + 74, 192, 26);
// Declara 'tableGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const tableGrad = ctx.createLinearGradient(mtX, mtY, mtX, mtY + 76);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            tableGrad.addColorStop(0, '#9a4409');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            tableGrad.addColorStop(1, '#6b3714');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = tableGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mtX, mtY, 220, 76);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(mtX, mtY, 220, 76);

// Comentário do código: observação para leitores, não é executado.
            // Mapa náutico sobre a mesa
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#fef3c7';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mtX + 20, mtY + 16, 86, 46);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#dc2626';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mtX + 30, mtY + 48);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mtX + 94, mtY + 24);
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();

// Comentário do código: observação para leitores, não é executado.
            // Chapéu de Palha do Luffy sombreado sobre a mesa
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.22)';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(mtX + 143, mtY + 45, 26, 11, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#facc15';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#a16207';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(mtX + 142, mtY + 42, 26, 11, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Define arco/círculo no caminho do canvas.
            ctx.arc(mtX + 142, mtY + 38, 14, Math.PI, 0);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#dc2626';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mtX + 128, mtY + 35, 28, 4);

// Comentário do código: observação para leitores, não é executado.
            // Prato de porcelana com carne assada e osso
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#f8fafc';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#cbd5e1';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.5;
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(mtX + 190, mtY + 44, 20, 11, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Desenha o contorno do caminho atual do canvas.
            ctx.stroke();
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#fef3c7';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mtX + 174, mtY + 41, 32, 4);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#b91c1c';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.ellipse(mtX + 190, mtY + 43, 12, 6, 0, 0, Math.PI * 2);
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();

// Comentário do código: observação para leitores, não é executado.
            // Mesa Isolada com o Computador Grande com Papel de Parede Windows (canto inferior direito)
// Declara 'pcTableX' como variável (const); a linha também informa seu valor inicial/expressão.
            const pcTableX = rx + 668;
// Declara 'pcTableY' como variável (const); a linha também informa seu valor inicial/expressão.
            const pcTableY = ry + 325;
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = 'rgba(0,0,0,0.34)';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(pcTableX + 14, pcTableY + 102, 204, 24);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#451a03';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(pcTableX + 12, pcTableY + 86, 188, 28);
// Declara 'pcDeskGrad' como variável (const); a linha também informa seu valor inicial/expressão.
            const pcDeskGrad = ctx.createLinearGradient(pcTableX, pcTableY, pcTableX, pcTableY + 88);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            pcDeskGrad.addColorStop(0, '#854d0e');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            pcDeskGrad.addColorStop(1, '#5c2804');
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = pcDeskGrad;
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#2d1305';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 3;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(pcTableX, pcTableY, 212, 88);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(pcTableX, pcTableY, 212, 88);

// Comentário do código: observação para leitores, não é executado.
            // Monitor Grande com fundo clássico Windows (céu azul + colina verde + barra de tarefas)
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#0f172a';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#94a3b8';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(pcTableX + 52, pcTableY + 8, 108, 56);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(pcTableX + 52, pcTableY + 8, 108, 56);

// Declara 'mScrX' como variável (const); a linha também informa seu valor inicial/expressão.
            const mScrX = pcTableX + 57;
// Declara 'mScrY' como variável (const); a linha também informa seu valor inicial/expressão.
            const mScrY = pcTableY + 13;
// Declara 'mScrW' como variável (const); a linha também informa seu valor inicial/expressão.
            const mScrW = 98;
// Declara 'mScrH' como variável (const); a linha também informa seu valor inicial/expressão.
            const mScrH = 46;
// Comentário do código: observação para leitores, não é executado.
            // Céu azul Windows
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#2563eb';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mScrX, mScrY, mScrW, mScrH);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#60a5fa';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mScrX, mScrY + 12, mScrW, 18);
// Comentário do código: observação para leitores, não é executado.
            // Colina verde estilo Windows XP
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#22c55e';
// Inicia novo caminho gráfico no canvas.
            ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
            ctx.moveTo(mScrX, mScrY + 30);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.quadraticCurveTo(mScrX + 46, mScrY + 20, mScrX + mScrW, mScrY + 34);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mScrX + mScrW, mScrY + mScrH);
// Acrescenta segmento de linha ao caminho do canvas.
            ctx.lineTo(mScrX, mScrY + mScrH);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.closePath();
// Preenche a forma atual do canvas com a cor configurada.
            ctx.fill();
// Comentário do código: observação para leitores, não é executado.
            // Barra de tarefas Windows e botão Iniciar
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#1d4ed8';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mScrX, mScrY + mScrH - 7, mScrW, 7);
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#16a34a';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(mScrX, mScrY + mScrH - 7, 16, 7);

// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#cbd5e1';
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(pcTableX + 64, pcTableY + 70, 84, 13);

// Comentário do código: observação para leitores, não é executado.
            // Estante divisória baixa de madeira no canto inferior direito
// Define a cor de preenchimento para as próximas formas desenhadas no canvas.
            ctx.fillStyle = '#c89d6c';
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#5c2804';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 2.5;
// Desenha retângulo preenchido no canvas com posição e dimensões informadas.
            ctx.fillRect(rx + 668, ry + 482, 212, 54);
// Desenha contorno retangular no canvas.
            ctx.strokeRect(rx + 668, ry + 482, 212, 54);
// Define a cor do contorno para as próximas formas do canvas.
            ctx.strokeStyle = '#78350f';
// Configura a largura dos contornos no canvas.
            ctx.lineWidth = 1.8;
// Percorre cada elemento da coleção e executa callback para ele.
            [498, 514].forEach((sy) => {
// Inicia novo caminho gráfico no canvas.
                ctx.beginPath();
// Move o ponto atual do caminho do canvas sem traçar linha.
                ctx.moveTo(rx + 672, ry + sy);
// Acrescenta segmento de linha ao caminho do canvas.
                ctx.lineTo(rx + 876, ry + sy);
// Desenha o contorno do caminho atual do canvas.
                ctx.stroke();
// Fecha o bloco/objeto iniciado anteriormente.
            });

// Comentário do código: observação para leitores, não é executado.
            // Desenhar Sabo dentro da cabine
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
            drawCharacter2D(
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                { isSabo: true },
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                rx + state.cabinPlayer.x,
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                ry + state.cabinPlayer.y,
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                state.cabinPlayer.walkCycle
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            );

// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.restore();
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Comentário do código: observação para leitores, não é executado.
        // 5. COLISÕES, MOVIMENTAÇÃO E TRANSIÇÕES DE CENA
// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Declara a função 'canMoveOverworld2D' com parâmetros nx, ny; bloco seguinte contém o procedimento.
        function canMoveOverworld2D(nx, ny) {
// Comentário do código: observação para leitores, não é executado.
            // Bloqueio sólido da base do muro e pilares do portão de Loguetown (passagem livre entre x: 826..1074)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (ny > 926 && ny < 962 && (nx < 826 || nx > 1074)) {
// Devolve um valor à função chamadora e encerra a execução da função.
                return false;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Praça de Execução (y: 350..926 — permite andar atrás do muro até encostar nele)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (ny <= 926) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (nx < 370 || nx > 1530 || ny < 350) return false;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (nx > 850 && nx < 1050 && ny < 480) return false;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (Math.abs(nx - 600) < 72 && Math.abs(ny - 580) < 68) return false;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (Math.abs(nx - 1300) < 72 && Math.abs(ny - 580) < 68) return false;
// Comentário do código: observação para leitores, não é executado.
                // Colisão apenas na base/balcão das barracas (permitindo passar por trás dos toldos)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (Math.abs(nx - 510) < 62 && ny > 704 && ny < 744) return false;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (Math.abs(nx - 1390) < 62 && ny > 704 && ny < 744) return false;
// Devolve um valor à função chamadora e encerra a execução da função.
                return true;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Passagem sob a placa Loguetown, Avenida Comercial estreita e Cais (y: 926..2945)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (ny > 926 && ny <= 2945) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (ny >= 1025 && ny <= 2890) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (nx < 814 || nx > 1086) return false;
// Fecha o bloco/objeto iniciado anteriormente.
                } else if (ny >= 962) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (nx < 430 || nx > 1470) return false;
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (const s of shopsData) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (nx > s.x - 14 && nx < s.x + s.w + 14 && ny > s.y - 14 && ny < s.y + s.h + 14) {
// Devolve um valor à função chamadora e encerra a execução da função.
                        return false;
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Devolve um valor à função chamadora e encerra a execução da função.
                return true;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Prancha de Embarque (y: 2945..3130)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (ny > 2945 && ny < 3130) {
// Devolve um valor à função chamadora e encerra a execução da função.
                return Math.abs(nx - 950) <= 36;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Convés amplo do Going Merry e corredor de entrada para a casinha (y: 3130..3236)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (ny >= 3130 && ny <= 3236) {
// Comentário do código: observação para leitores, não é executado.
                // Corredor de entrada até a porta do quarto da casinha (x: 1105..1195, y: 3198..3236)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (nx >= 1105 && ny >= 3198) {
// Devolve um valor à função chamadora e encerra a execução da função.
                    return nx <= 1195 && ny <= 3236;
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Devolve um valor à função chamadora e encerra a execução da função.
                return nx >= 635 && nx <= 1105;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Devolve um valor à função chamadora e encerra a execução da função.
            return false;
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'canMoveCabin' com parâmetros nx, ny; bloco seguinte contém o procedimento.
        function canMoveCabin(nx, ny) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (nx < 34 || nx > 886 || ny < 168 || ny > 536) return false;
// Comentário do código: observação para leitores, não é executado.
            // Mesa central (x: 345..565, y: 245..325)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (nx > 330 && nx < 580 && ny > 235 && ny < 342) return false;
// Comentário do código: observação para leitores, não é executado.
            // Mesa do computador (x: 668..880, y: 325..425)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (nx > 652 && nx < 885 && ny > 315 && ny < 438) return false;
// Comentário do código: observação para leitores, não é executado.
            // Estante divisória inferior direita (x: 668..880, y: 482..536)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (nx > 654 && nx < 885 && ny > 472) return false;
// Comentário do código: observação para leitores, não é executado.
            // Pesos (x: 26..144, y: 184..245)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (nx < 155 && ny > 175 && ny < 252) return false;
// Comentário do código: observação para leitores, não é executado.
            // Caixas + Rede inferior esquerda (x: 26..172, y: 360..540)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (nx < 180 && ny > 355) return false;
// Comentário do código: observação para leitores, não é executado.
            // Pilha de livros no chão (x: 215..252, y: 445..495)
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (nx > 202 && nx < 262 && ny > 435 && ny < 502) return false;
// Devolve um valor à função chamadora e encerra a execução da função.
            return true;
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'openDialogue' com parâmetros speaker, role, avatar, lines; bloco seguinte contém o procedimento.
        function openDialogue(speaker, role, avatar, lines) {
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.dialogue.active = true;
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.dialogue.speaker = speaker;
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.dialogue.role = role;
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.dialogue.avatar = avatar;
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.dialogue.lines = lines;
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.dialogue.index = 0;
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            renderDialogueBox();
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'renderDialogueBox' com parâmetros ; bloco seguinte contém o procedimento.
        function renderDialogueBox() {
// Declara 'box' como variável (const); a linha também informa seu valor inicial/expressão.
            const box = document.getElementById('dialogueBox');
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (!state.dialogue.active) {
// Adiciona classe CSS ao elemento, alterando estado/visual.
                box.classList.add('hidden');
// Devolve um valor à função chamadora e encerra a execução da função.
                return;
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Remove classe CSS do elemento, alterando estado/visual.
            box.classList.remove('hidden');
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
            document.getElementById('dialogueSpeaker').textContent = state.dialogue.speaker;
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
            document.getElementById('dialogueRole').textContent = state.dialogue.role;
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
            document.getElementById('dialogueAvatar').textContent = state.dialogue.avatar;
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
            document.getElementById('dialogueContent').textContent = state.dialogue.lines[state.dialogue.index];
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'advanceDialogue' com parâmetros ; bloco seguinte contém o procedimento.
        function advanceDialogue() {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (!state.dialogue.active) return;
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            state.dialogue.index++;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.dialogue.index >= state.dialogue.lines.length) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.dialogue.active = false;
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            renderDialogueBox();
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
        document.getElementById('btnNextDialogue').addEventListener('click', advanceDialogue);

// Declara a função 'triggerInteraction' com parâmetros ; bloco seguinte contém o procedimento.
        function triggerInteraction() {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.dialogue.active) {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                advanceDialogue();
// Devolve um valor à função chamadora e encerra a execução da função.
                return;
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.scene === 'COMPUTER') {
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.scene = 'CABIN';
// Devolve um valor à função chamadora e encerra a execução da função.
                return;
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Declara 'item' como variável (const); a linha também informa seu valor inicial/expressão.
            const item = state.nearbyInteractable;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (!item) return;

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (item.type === 'npc') {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                openDialogue(item.data.name, item.data.role, item.data.avatar, item.data.dialogues);
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (item.type === 'execution_tower') {
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                openDialogue(
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                    'Plataforma de Execução',
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                    'Marco Histórico de Loguetown',
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                    '⚔️',
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    [
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                        'Aqui o Rei dos Piratas Gol D. Roger deu início à Grande Era dos Piratas com suas últimas palavras!',
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                        'Sabo observa a torre com determinação antes de seguir rumo ao porto.'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    ]
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                );
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (item.type === 'shop') {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                openDialogue(item.data.label, 'Comércio de Loguetown', '🏪', [item.data.desc]);
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (item.type === 'enter_cabin') {
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.scene = 'CABIN';
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.cabinPlayer.x = 70;
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.cabinPlayer.y = 315;
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('hudLocation').textContent = 'Cabine do Going Merry';
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('questText').textContent = 'Cabine do Going Merry • Aproxime-se do computador à direita e pressione [E]';
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (item.type === 'exit_cabin') {
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.scene = 'OVERWORLD';
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.player.x = 1135;
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.player.y = 3215;
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('hudLocation').textContent = 'Convés do Going Merry';
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('questText').textContent = 'Explore Loguetown • [WASD/Setas] Andar • Siga ao sul até o Porto e o Going Merry';
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (item.type === 'computer') {
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.scene = 'COMPUTER';
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.portExeOpen = false;
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.nearbyInteractable = null;
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (item.type === 'cabin_table') {
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                openDialogue(
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                    'Mesa de Navegação & Provisões',
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                    'Going Merry',
// Separa este item do próximo em lista, array, argumentos ou propriedades.
                    '👒',
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    [
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                        'Sobre a mesa estão o mapa da rota para a Reverse Mountain, o Chapéu de Palha do Luffy e um prato farto de comida!'
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
                    ]
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                );
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Comentário do código: observação para leitores, não é executado.
        // Controles de Teclado, Mouse e Touch
// Registra um ouvinte; a callback será acionada quando ocorrer o evento.
        window.addEventListener('keydown', (e) => {
// Declara 'key' como variável (const); a linha também informa seu valor inicial/expressão.
            const key = e.key.toLowerCase();
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.keys[key] = true;

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (key === 'e' || key === ' ') {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                e.preventDefault();
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                triggerInteraction();
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (key === 'escape') {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (state.dialogue.active) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    state.dialogue.active = false;
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                    renderDialogueBox();
// Fecha o bloco/objeto iniciado anteriormente.
                } else if (state.scene === 'COMPUTER') {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (state.portExeOpen) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                        state.portExeOpen = false;
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                        document.getElementById('portExeWindow').classList.add('hidden');
// Fecha o bloco/objeto iniciado anteriormente.
                    } else {
// Atribui ou atualiza variável/estado com a expressão à direita.
                        state.scene = 'CABIN';
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('guideModal').classList.add('hidden');
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (key === 'm') {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                toggleMusic();
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        });

// Registra um ouvinte; a callback será acionada quando ocorrer o evento.
        window.addEventListener('keyup', (e) => {
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.keys[e.key.toLowerCase()] = false;
// Fecha o bloco/objeto iniciado anteriormente.
        });

// Registra um ouvinte; a callback será acionada quando ocorrer o evento.
        canvas.addEventListener('click', (e) => {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.scene !== 'COMPUTER') return;
// Declara 'rect' como variável (const); a linha também informa seu valor inicial/expressão.
            const rect = canvas.getBoundingClientRect();
// Declara 'mx' como variável (const); a linha também informa seu valor inicial/expressão.
            const mx = e.clientX - rect.left;
// Declara 'my' como variável (const); a linha também informa seu valor inicial/expressão.
            const my = e.clientY - rect.top;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
            for (const btn of state.computerButtons) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (mx >= btn.x && mx <= btn.x + btn.w && my >= btn.y && my <= btn.y + btn.h) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (btn.action === 'exit') {
// Atribui ou atualiza variável/estado com a expressão à direita.
                        state.portExeOpen = false;
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                        document.getElementById('portExeWindow').classList.add('hidden');
// Atribui ou atualiza variável/estado com a expressão à direita.
                        state.scene = 'CABIN';
// Fecha o bloco/objeto iniciado anteriormente.
                    } else if (btn.action === 'open_port_exe') {
// Atribui ou atualiza variável/estado com a expressão à direita.
                        state.portExeOpen = true;
// Declara 'frame' como variável (const); a linha também informa seu valor inicial/expressão.
                        const frame = document.getElementById('portExeFrame');
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                        if (!frame.src || frame.src === window.location.href) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                            frame.src = 'https://mypersonalportifolioonepiece.onrender.com';
// Fecha o bloco/objeto iniciado anteriormente.
                        }
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Interrompe o laço ou switch atual.
                    break;
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        });

// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
        document.getElementById('btnClosePortExe').addEventListener('click', () => {
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.portExeOpen = false;
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
            document.getElementById('portExeWindow').classList.add('hidden');
// Fecha o bloco/objeto iniciado anteriormente.
        });

// Seleciona todos os elementos DOM que correspondem ao seletor CSS indicado.
        document.querySelectorAll('#mobileControls [data-dir]').forEach((btn) => {
// Declara 'dir' como variável (const); a linha também informa seu valor inicial/expressão.
            const dir = btn.getAttribute('data-dir');
// Registra um ouvinte; a callback será acionada quando ocorrer o evento.
            btn.addEventListener('touchstart', (e) => {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                e.preventDefault();
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.touchDir = dir;
// Fecha o bloco/objeto iniciado anteriormente.
            });
// Registra um ouvinte; a callback será acionada quando ocorrer o evento.
            btn.addEventListener('touchend', (e) => {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                e.preventDefault();
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.touchDir = null;
// Fecha o bloco/objeto iniciado anteriormente.
            });
// Fecha o bloco/objeto iniciado anteriormente.
        });
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
        document.getElementById('btnMobileInteract').addEventListener('click', triggerInteraction);

// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Comentário do código: observação para leitores, não é executado.
        // 6. LOOP PRINCIPAL DE ATUALIZAÇÃO E RENDERIZAÇÃO
// Comentário do código: observação para leitores, não é executado.
        // =========================================================================
// Declara 'lastTime' como variável (let); a linha também informa seu valor inicial/expressão.
        let lastTime = performance.now();

// Declara a função 'update' com parâmetros dt; bloco seguinte contém o procedimento.
        function update(dt) {
// Comentário do código: observação para leitores, não é executado.
            // Relógio do jogo
// Atribui ou atualiza variável/estado com a expressão à direita.
            state.timeAccumulator += dt;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.timeAccumulator >= 2.5) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.timeAccumulator = 0;
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.gameMinutes = (state.gameMinutes + 10) % (24 * 60);
// Declara 'hh' como variável (const); a linha também informa seu valor inicial/expressão.
                const hh = String(Math.floor(state.gameMinutes / 60)).padStart(2, '0');
// Declara 'mm' como variável (const); a linha também informa seu valor inicial/expressão.
                const mm = String(state.gameMinutes % 60).padStart(2, '0');
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('hudTime').textContent = `${hh}:${mm}`;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.dialogue.active || state.scene === 'COMPUTER') {
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('interactPrompt').classList.add('hidden');
// Devolve um valor à função chamadora e encerra a execução da função.
                return;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Declara 'dx' como variável (let); a linha também informa seu valor inicial/expressão.
            let dx = 0;
// Declara 'dy' como variável (let); a linha também informa seu valor inicial/expressão.
            let dy = 0;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.keys['w'] || state.keys['arrowup'] || state.touchDir === 'up') dy -= 1;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.keys['s'] || state.keys['arrowdown'] || state.touchDir === 'down') dy += 1;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.keys['a'] || state.keys['arrowleft'] || state.touchDir === 'left') dx -= 1;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.keys['d'] || state.keys['arrowright'] || state.touchDir === 'right') dx += 1;

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (dx !== 0 && dy !== 0) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                dx *= 0.7071;
// Atribui ou atualiza variável/estado com a expressão à direita.
                dy *= 0.7071;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.scene === 'OVERWORLD') {
// Declara 'p' como variável (const); a linha também informa seu valor inicial/expressão.
                const p = state.player;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (dx !== 0 || dy !== 0) {
// Declara 'nx' como variável (const); a linha também informa seu valor inicial/expressão.
                    const nx = p.x + dx * p.speed * dt;
// Declara 'ny' como variável (const); a linha também informa seu valor inicial/expressão.
                    const ny = p.y + dy * p.speed * dt;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (canMoveOverworld2D(nx, p.y)) p.x = nx;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (canMoveOverworld2D(p.x, ny)) p.y = ny;
// Atribui ou atualiza variável/estado com a expressão à direita.
                    p.walkCycle += dt * 12;
// Fecha o bloco/objeto iniciado anteriormente.
                } else {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    p.walkCycle = 0;
// Fecha o bloco/objeto iniciado anteriormente.
                }

// Comentário do código: observação para leitores, não é executado.
                // Atualizar nome da localização no HUD
// Declara 'locEl' como variável (const); a linha também informa seu valor inicial/expressão.
                const locEl = document.getElementById('hudLocation');
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (p.y < 920) locEl.textContent = 'Praça de Execução';
// Verifica condição alternativa se os testes anteriores não passaram.
                else if (p.y < 2890) locEl.textContent = 'Avenida Comercial';
// Verifica condição alternativa se os testes anteriores não passaram.
                else if (p.y < 3155) locEl.textContent = 'Porto de Loguetown';
// Abre o caminho alternativo para quando a condição anterior é falsa.
                else locEl.textContent = 'Convés do Going Merry';

// Comentário do código: observação para leitores, não é executado.
                // Verificar interações próximas
// Declara 'found' como variável (let); a linha também informa seu valor inicial/expressão.
                let found = null;
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (const npc of npcsData) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (Math.hypot(p.x - npc.x, p.y - npc.y) < 68) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                        found = { type: 'npc', label: `Conversar com ${npc.name}`, data: npc };
// Interrompe o laço ou switch atual.
                        break;
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (!found && Math.hypot(p.x - 950, p.y - 490) < 88) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    found = { type: 'execution_tower', label: 'Plataforma de Execução de Gol D. Roger' };
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (!found) {
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                    for (const s of shopsData) {
// Declara 'doorX' como variável (const); a linha também informa seu valor inicial/expressão.
                        const doorX = s.side === 'left' ? s.x + s.w - 10 : s.x + 10;
// Declara 'doorY' como variável (const); a linha também informa seu valor inicial/expressão.
                        const doorY = s.y + s.h - 35;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                        if (Math.hypot(p.x - doorX, p.y - doorY) < 68) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                            found = { type: 'shop', label: s.label, data: s };
// Interrompe o laço ou switch atual.
                            break;
// Fecha o bloco/objeto iniciado anteriormente.
                        }
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (!found && Math.hypot(p.x - 1155, p.y - 3212) < 88) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    found = { type: 'enter_cabin', label: 'Entrar na Cabine do Going Merry' };
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.nearbyInteractable = found;

// Comentário do código: observação para leitores, não é executado.
                // Atualizar movimentação livre em 8 direções dos 26 NPCs
// Inicia laço de repetição, controlado por inicialização, condição e atualização.
                for (const npc of npcsData) {
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (Math.hypot(p.x - npc.x, p.y - npc.y) < 62) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                        npc.walkCycle = 0;
// Pula o restante da iteração atual e avança para a próxima.
                        continue;
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Atribui ou atualiza variável/estado com a expressão à direita.
                    npc.moveTimer -= dt;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (npc.moveTimer <= 0) {
// Gera valor pseudoaleatório para introduzir variação.
                        npc.moveTimer = 1.4 + Math.random() * 2.2;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                        if (Math.random() < 0.14) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.dirX = 0;
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.dirY = 0;
// Fecha o bloco/objeto iniciado anteriormente.
                        } else {
// Declara 'angle' como variável (const); a linha também informa seu valor inicial/expressão.
                            const angle = Math.random() * Math.PI * 2;
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.dirX = Math.cos(angle);
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.dirY = Math.sin(angle);
// Fecha o bloco/objeto iniciado anteriormente.
                        }
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (npc.dirX !== 0 || npc.dirY !== 0) {
// Declara 'nx' como variável (const); a linha também informa seu valor inicial/expressão.
                        const nx = npc.x + npc.dirX * npc.speed * dt;
// Declara 'ny' como variável (const); a linha também informa seu valor inicial/expressão.
                        const ny = npc.y + npc.dirY * npc.speed * dt;
// Declara 'b' como variável (const); a linha também informa seu valor inicial/expressão.
                        const b = npc.bounds;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                        if (nx >= b.minX && nx <= b.maxX && ny >= b.minY && ny <= b.maxY && canMoveOverworld2D(nx, ny)) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.x = nx;
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.y = ny;
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.walkCycle += dt * 10;
// Fecha o bloco/objeto iniciado anteriormente.
                        } else {
// Comentário do código: observação para leitores, não é executado.
                            // Escolhe nova direção aleatória livre ao encontrar obstáculo
// Declara 'newAngle' como variável (const); a linha também informa seu valor inicial/expressão.
                            const newAngle = Math.random() * Math.PI * 2;
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.dirX = Math.cos(newAngle);
// Atribui ou atualiza variável/estado com a expressão à direita.
                            npc.dirY = Math.sin(newAngle);
// Gera valor pseudoaleatório para introduzir variação.
                            npc.moveTimer = 0.8 + Math.random();
// Fecha o bloco/objeto iniciado anteriormente.
                        }
// Fecha o bloco/objeto iniciado anteriormente.
                    } else {
// Atribui ou atualiza variável/estado com a expressão à direita.
                        npc.walkCycle = 0;
// Fecha o bloco/objeto iniciado anteriormente.
                    }
// Fecha o bloco/objeto iniciado anteriormente.
                }

// Fecha o bloco/objeto iniciado anteriormente.
            } else if (state.scene === 'CABIN') {
// Declara 'cp' como variável (const); a linha também informa seu valor inicial/expressão.
                const cp = state.cabinPlayer;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (dx !== 0 || dy !== 0) {
// Declara 'nx' como variável (const); a linha também informa seu valor inicial/expressão.
                    const nx = cp.x + dx * cp.speed * dt;
// Declara 'ny' como variável (const); a linha também informa seu valor inicial/expressão.
                    const ny = cp.y + dy * cp.speed * dt;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (canMoveCabin(nx, cp.y)) cp.x = nx;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                    if (canMoveCabin(cp.x, ny)) cp.y = ny;
// Atribui ou atualiza variável/estado com a expressão à direita.
                    cp.walkCycle += dt * 12;
// Fecha o bloco/objeto iniciado anteriormente.
                } else {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    cp.walkCycle = 0;
// Fecha o bloco/objeto iniciado anteriormente.
                }

// Declara 'found' como variável (let); a linha também informa seu valor inicial/expressão.
                let found = null;
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (cp.x < 85 && Math.abs(cp.y - 310) < 55) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    found = { type: 'exit_cabin', label: 'Voltar ao Convés do Going Merry' };
// Fecha o bloco/objeto iniciado anteriormente.
                } else if (Math.hypot(cp.x - 675, cp.y - 375) < 88) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    found = { type: 'computer', label: 'Acessar Computador de Bordo' };
// Fecha o bloco/objeto iniciado anteriormente.
                } else if (Math.hypot(cp.x - 455, cp.y - 355) < 78) {
// Atribui ou atualiza variável/estado com a expressão à direita.
                    found = { type: 'cabin_table', label: 'Inspecionar Mapa e Chapéu de Palha' };
// Fecha o bloco/objeto iniciado anteriormente.
                }
// Atribui ou atualiza variável/estado com a expressão à direita.
                state.nearbyInteractable = found;
// Fecha o bloco/objeto iniciado anteriormente.
            }

// Comentário do código: observação para leitores, não é executado.
            // Atualizar prompt flutuante
// Declara 'promptEl' como variável (const); a linha também informa seu valor inicial/expressão.
            const promptEl = document.getElementById('interactPrompt');
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.nearbyInteractable && state.scene !== 'COMPUTER') {
// Remove classe CSS do elemento, alterando estado/visual.
                promptEl.classList.remove('hidden');
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('interactLabel').textContent = state.nearbyInteractable.label;
// Fecha o bloco/objeto iniciado anteriormente.
            } else {
// Adiciona classe CSS ao elemento, alterando estado/visual.
                promptEl.classList.add('hidden');
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'render' com parâmetros ; bloco seguinte contém o procedimento.
        function render() {
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            ctx.clearRect(0, 0, canvas.width, canvas.height);
// Declara 'hudTopLeftEl' como variável (const); a linha também informa seu valor inicial/expressão.
            const hudTopLeftEl = document.getElementById('hudTopLeft');

// Verifica condição: o bloco associado só é executado se ela for verdadeira.
            if (state.scene === 'OVERWORLD') {
// Remove classe CSS do elemento, alterando estado/visual.
                hudTopLeftEl.classList.remove('hidden');
// Declara 'cityLeft' como variável (const); a linha também informa seu valor inicial/expressão.
                const cityLeft = 25;
// Declara 'cityRight' como variável (const); a linha também informa seu valor inicial/expressão.
                const cityRight = 1875;
// Declara 'cityWidth' como variável (const); a linha também informa seu valor inicial/expressão.
                const cityWidth = cityRight - cityLeft; // 1850px centralizados em x = 950
// Comentário do código: observação para leitores, não é executado.
                // Zoom mais afastado na cidade para enquadrar melhor as praças, prédios e o porto
// Declara 'baseZoom' como variável (const); a linha também informa seu valor inicial/expressão.
                const baseZoom = 0.82;
// Declara 'zoom' como variável (const); a linha também informa seu valor inicial/expressão.
                const zoom = Math.max(baseZoom, canvas.width / cityWidth);
// Declara 'viewW' como variável (const); a linha também informa seu valor inicial/expressão.
                const viewW = canvas.width / zoom;
// Declara 'viewH' como variável (const); a linha também informa seu valor inicial/expressão.
                const viewH = canvas.height / zoom;

// Declara 'camX' como variável (const); a linha também informa seu valor inicial/expressão.
                const camX = Math.max(cityLeft, Math.min(cityRight - viewW, state.player.x - viewW / 2));
// Declara 'camY' como variável (const); a linha também informa seu valor inicial/expressão.
                const camY = Math.max(0, Math.min(3440 - viewH, state.player.y - viewH / 2));

// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.save();
// Verifica condição: o bloco associado só é executado se ela for verdadeira.
                if (zoom !== 1) ctx.scale(zoom, zoom);

// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawTiledGround2D(camX, camY, viewW, viewH);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawSurroundingBuildings2D(camX, camY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawPalaceAndExecutionTower(camX, camY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawPlazaProps2D(camX, camY);
// Percorre cada elemento da coleção e executa callback para ele.
                shopsData.forEach((shop) => drawShop2D(shop, camX, camY));
// Percorre cada elemento da coleção e executa callback para ele.
                [460, 660, 1240, 1440].forEach((px) => drawPalmTree2D(px, 2915, camX, camY));

// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawGoingMerry2D(camX, camY);

// Comentário do código: observação para leitores, não é executado.
                // Ordenar Sabo e NPCs por Y (Y-sorting)
// Declara 'entities' como variável (const); a linha também informa seu valor inicial/expressão.
                const entities = [
// Abre um bloco ou objeto; agrupa instruções ou propriedades relacionadas.
                    { y: state.player.y, draw: () => drawCharacter2D({ isSabo: true }, state.player.x - camX, state.player.y - camY, state.player.walkCycle) },
// Transforma elementos da coleção e retorna uma nova coleção com os resultados.
                    ...npcsData.map((npc) => ({
// Define o campo/propriedade 'y' com o valor à direita.
                        y: npc.y,
// Define o campo/propriedade 'draw' com o valor à direita.
                        draw: () => drawCharacter2D(npc, npc.x - camX, npc.y - camY, npc.walkCycle || 0)
// Fecha o bloco/objeto iniciado anteriormente.
                    }))
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ];
// Define função arrow/callback que será executada no contexto de chamada.
                entities.sort((a, b) => a.y - b.y);
// Percorre cada elemento da coleção e executa callback para ele.
                entities.forEach((ent) => ent.draw());

// Comentário do código: observação para leitores, não é executado.
                // Mastro/verga superior do Going Merry, toldos das barracas e Arco "Loguetown" POR CIMA dos personagens
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawGoingMerryMastOverhead(camX, camY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawBoothCanopiesOverhead(camX, camY);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawLoguetownArchOverhead(camX, camY);

// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                ctx.restore();
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (state.scene === 'CABIN') {
// Remove classe CSS do elemento, alterando estado/visual.
                hudTopLeftEl.classList.remove('hidden');
// Procura elemento DOM pelo ID informado para acessar/alterar a interface.
                document.getElementById('portExeWindow').classList.add('hidden');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawCabinScene();
// Fecha o bloco/objeto iniciado anteriormente.
            } else if (state.scene === 'COMPUTER') {
// Adiciona classe CSS ao elemento, alterando estado/visual.
                hudTopLeftEl.classList.add('hidden');
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
                drawFocusedComputerScene();
// Fecha o bloco/objeto iniciado anteriormente.
            }
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Declara a função 'gameLoop' com parâmetros now; bloco seguinte contém o procedimento.
        function gameLoop(now) {
// Declara 'dt' como variável (const); a linha também informa seu valor inicial/expressão.
            const dt = Math.min(0.05, (now - lastTime) / 1000);
// Atribui ou atualiza variável/estado com a expressão à direita.
            lastTime = now;
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            update(dt);
// Encerra uma instrução JavaScript; a operação específica é indicada pelos termos e operadores.
            render();
// Solicita ao navegador que execute a atualização no próximo quadro de animação.
            requestAnimationFrame(gameLoop);
// Fecha o bloco/objeto iniciado anteriormente.
        }

// Solicita ao navegador que execute a atualização no próximo quadro de animação.
        requestAnimationFrame(gameLoop);
// Parte de expressão/instrução JavaScript; seu papel é definido pelos nomes, operadores e contexto do bloco.
