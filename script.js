const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginContainer = document.getElementById("login-container");
const mainContainer = document.getElementById("main-container");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("error-message");
const userName = document.getElementById("userName");

const bookGrid = document.getElementById("bookGrid");
const rentedBooksGrid = document.getElementById("rentedBooks");

// Livros com imagens da pasta local
const livros = [
  { titulo: "Dom Casmurro", autor: "Machado de Assis", capa: "imagens/livro1.jpg" },
  { titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", capa: "imagens/livro2.jpg" },
  { titulo: "1984", autor: "George Orwell", capa: "imagens/livro3.jpg" },
  { titulo: "A Culpa é das Estrelas", autor: "John Green", capa: "imagens/livro4.jpg" },
  { titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling", capa: "imagens/livro5.jpg" }
];

let alugados = [];

loginBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();
  const senha = passwordInput.value.trim();

  if (email === "user@teste.com" && senha === "1234") {
    loginContainer.classList.add("fade-out");

    setTimeout(() => {
      loginContainer.classList.add("hidden");
      mainContainer.classList.remove("hidden");
      mainContainer.classList.add("visible");
      userName.textContent = email.split("@")[0];
      carregarLivros();
    }, 800);
  } else {
    errorMsg.textContent = "Email ou senha incorretos!";
  }
});

logoutBtn.addEventListener("click", () => {
  mainContainer.classList.remove("visible");
  setTimeout(() => {
    mainContainer.classList.add("hidden");
    loginContainer.classList.remove("fade-out", "hidden");
    emailInput.value = "";
    passwordInput.value = "";
    errorMsg.textContent = "";
  }, 500);
});

function carregarLivros() {
  bookGrid.innerHTML = "";
  livros.forEach((livro, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${livro.capa}" alt="${livro.titulo}">
      <h4>${livro.titulo}</h4>
      <p>${livro.autor}</p>
      <button onclick="alugarLivro(${index})">Alugar</button>
    `;
    bookGrid.appendChild(card);
  });
}

function alugarLivro(index) {
  const livro = livros[index];
  if (!alugados.includes(livro)) {
    alugados.push(livro);
    atualizarAlugados();
    alert(`Você alugou "${livro.titulo}"!`);
  }
}

function atualizarAlugados() {
  rentedBooksGrid.innerHTML = "";
  alugados.forEach((livro) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${livro.capa}" alt="${livro.titulo}">
      <h4>${livro.titulo}</h4>
      <p>${livro.autor}</p>
    `;
    rentedBooksGrid.appendChild(card);
  });
}

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) section.scrollIntoView({ behavior: "smooth" });
}
