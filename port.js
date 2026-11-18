// ==========================================
// PROTEÇÃO DE ACESSO
// ==========================================

if (sessionStorage.getItem("logado") !== "true") {
    window.location.href = "index.html";
} else {

    // ==========================================
    // QUANDO A PÁGINA CARREGAR
    // ==========================================

    document.addEventListener("DOMContentLoaded", function () {

        // ======================================
        // ANO AUTOMÁTICO
        // ======================================

        const elAno = document.getElementById("ano");

        if (elAno) {
            elAno.textContent = new Date().getFullYear();
        }


        // ======================================
        // BOTÃO SAIR
        // ======================================

        const btnSair = document.getElementById("btnSair");

        if (btnSair) {

            btnSair.addEventListener("click", function (event) {

                event.preventDefault();

                sessionStorage.clear();

                window.location.href = "index.html";

            });

        }
