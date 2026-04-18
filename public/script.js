async function calcular() {
    const valor = document.getElementById('valor').value;
    const taxa = document.getElementById('taxa').value;
    const meses = document.getElementById('meses').value;

    const resposta = await fetch('/calcular', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ valor, taxa, meses })
    });

    const dados = await resposta.json();

    document.getElementById('resultado').innerHTML = `
    Juros: R$ ${dados.juros} <br>
    Total: R$ ${dados.total}
  `;
}
