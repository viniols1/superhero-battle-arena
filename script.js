const url = 'https://akabab.github.io/superhero-api/api/all.json';

async function iniciarBatalha() {
    try {
    
        const resposta = await fetch(url);
        const listaHerois = await resposta.json();

        const h1 = listaHerois[Math.floor(Math.random() * listaHerois.length)];
        const h2 = listaHerois[Math.floor(Math.random() * listaHerois.length)];

        function montarCartao(heroi) {
            return `
                <img src="${heroi.images.sm}" alt="${heroi.name}">
                <h3>${heroi.name}</h3>
                
                <p>Inteligência: ${heroi.powerstats.intelligence}</p>
                <div class="barra-fundo"><div class="barra-preenchida" style="width: ${heroi.powerstats.intelligence}%; background: #2196F3;"></div></div>
                
                <p>Força: ${heroi.powerstats.strength}</p>
                <div class="barra-fundo"><div class="barra-preenchida" style="width: ${heroi.powerstats.strength}%; background: #f44336;"></div></div>
                
                <p>Velocidade: ${heroi.powerstats.speed}</p>
                <div class="barra-fundo"><div class="barra-preenchida" style="width: ${heroi.powerstats.speed}%; background: #ffeb3b;"></div></div>
                
                <p>Combate: ${heroi.powerstats.combat}</p>
                <div class="barra-fundo"><div class="barra-preenchida" style="width: ${heroi.powerstats.combat}%; background: #4caf50;"></div></div>
            `;
        }

        document.getElementById('heroi-1').innerHTML = montarCartao(h1);
        document.getElementById('heroi-2').innerHTML = montarCartao(h2);

        const total1 = Object.values(h1.powerstats).reduce((a, b) => a + b, 0);
        const total2 = Object.values(h2.powerstats).reduce((a, b) => a + b, 0);

        const areaResultado = document.getElementById('resultado-final');
        const textoVencedor = document.getElementById('texto-vencedor');
        
        areaResultado.style.display = 'block'; 

        if (total1 > total2) {
            textoVencedor.innerText = `🏆 O VENCEDOR É: ${h1.name}!`;
        } else if (total2 > total1) {
            textoVencedor.innerText = `🏆 O VENCEDOR É: ${h2.name}!`;
        } else {
            textoVencedor.innerText = "🤝 EMPATE TÉCNICO!";
        }

    } catch (erro) {
        console.error("Algo deu errado ao buscar os heróis:", erro);
    }
}

window.onload = iniciarBatalha;