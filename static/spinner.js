document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('form-prever');
    const btn = document.getElementById('btn-calcular');
    const btnText = btn.querySelector('.btn-text');
    const spinner = btn.querySelector('.spinner');
    const resultadoDiv = document.getElementById('resultado');

    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita recarregar a página

        btn.disabled = true;
        btnText.textContent = "Calculando...";
        spinner.style.display = "inline-flex";
        resultadoDiv.innerHTML = ""; // Limpa resultado anterior

        const alturaPai = document.getElementById('altura_pai').value;

        // Tempo mínimo de exibição do spinner (em ms)
        const tempoMinimo = 2000;
        const inicio = Date.now();

        fetch("/prever", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: "altura_pai=" + encodeURIComponent(alturaPai)
        })
        .then(response => response.json())
        .then(data => {
            const decorrido = Date.now() - inicio;
            const esperar = Math.max(0, tempoMinimo - decorrido);
            setTimeout(() => {
                resultadoDiv.innerHTML = `<div class="resultado">
                    Altura prevista do filho: <strong>${data.resultado} cm</strong>
                </div>`;
                btn.disabled = false;
                btnText.textContent = "Calcular";
                spinner.style.display = "none";
            }, esperar);
        })
        .catch(error => {
            resultadoDiv.innerHTML = "<div class='resultado'>Erro ao calcular.</div>";
            btn.disabled = false;
            btnText.textContent = "Calcular";
            spinner.style.display = "none";
        });
    });
});