const API_URL = "https://crudcrud.com/api/SUA_API_KEY/clientes";

const form = document.getElementById("cliente-form");
const listaClientes = document.getElementById("lista-clientes");

// ==========================
// LISTAR CLIENTES (GET)
// ==========================
async function listarClientes() {
    listaClientes.innerHTML = "";

    const response = await fetch(API_URL);
    const clientes = await response.json();

    clientes.forEach(cliente => {
        const li = document.createElement("li");
        li.textContent = `${cliente.nome} - ${cliente.email}`;

        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.classList.add("remover");
        btnExcluir.onclick = () => excluirCliente(cliente._id);

        li.appendChild(btnExcluir);
        listaClientes.appendChild(li);
    });
}

// ==========================
// CADASTRAR CLIENTE (POST)
// ==========================
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const cliente = { nome, email };

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cliente)
    });

    form.reset();
    listarClientes();
});

// ==========================
// EXCLUIR CLIENTE (DELETE)
// ==========================
async function excluirCliente(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    listarClientes();
}

// Carregar clientes ao abrir a página
listarClientes();
