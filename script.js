function calcularhidratação() {
    let peso = parseFloat(document.getElementById('peso').value);
    let resultado = document.getElementById('resultado');

    if (isNaN(peso)) {
        resultado.innerText = "Por favor, digite seu peso! ⚖️ ❌";
        document.body.style.backgroundColor = "#ffebee"; // Um vermelho bem suave
        resultado.style.color = "#c62828"; // Um vermelho mais forte para o texto
        return;
    }

    let totalMl = peso * 35;
    let totalLitros = (totalMl / 1000).toFixed(2); // Transforma em litros com 2 casas decimais

    resultado.innerText = `Você deve beber aproximadamente ${totalLitros}L de água por dia! 💧`;
    document.body.style.backgroundColor = "#e3f2fd"; // Um azul bem bonito
    resultado.style.color = "#1565c0"; // Um azul mais forte para o texto
        // Animação do copo enchendo
    let pesoMaximo = 150; // Peso máximo para a animação
    let alturaAgua = (peso / pesoMaximo) * 100;
    if (alturaAgua > 100) alturaAgua = 100; // Limita a altura da água a 100%
    document.getElementById('agua').style.height = alturaAgua + "%";
}
function limpar() {
    document.getElementById('peso').value = '';
    document.getElementById('resultado').innerText = '';
    document.body.style.backgroundColor = ''; 
    resultado.style.color = '';
        // Reseta a animação do copo
    document.getElementById('agua').style.height = "0%";
}