document.addEventListener("DOMContentLoaded", function () {
    const botao = document.getElementById("alertvant");

    botao.addEventListener("click", function () {
        const mensagem = `
Vantagens:
• Leve e fácil de aprender
• Reativo e eficiente com data binding
• Componentização intuitiva
• Integração gradual em projetos existentes

Desvantagens:
• Comunidade menor que React ou Angular
• Menor disponibilidade de vagas no mercado
• Documentação limitada
        `;
        alert(mensagem);
    });
});
