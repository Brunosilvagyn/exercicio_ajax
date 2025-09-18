async function carregarPerfil() {
  try {
    // Substitua pelo seu usuário do GitHub se quiser mudar
    const resposta = await fetch("https://api.github.com/users/Brunosilvagyn");

    if (!resposta.ok) {
      throw new Error("Erro na requisição: " + resposta.status);
    }

    const perfil = await resposta.json();

    // Preenche os elementos do HTML com os dados da API
    document.getElementById("avatar").src = perfil.avatar_url;
    document.getElementById("name").textContent = perfil.name || "Nome não informado";
    document.getElementById("username").textContent = "@" + perfil.login;
    document.getElementById("repos").textContent = perfil.public_repos;
    document.getElementById("followers").textContent = perfil.followers;
    document.getElementById("following").textContent = perfil.following;

    const link = document.getElementById("link");
    link.href = perfil.html_url;
    link.textContent = "Ver no GitHub";

  } catch (erro) {
    console.error("Erro ao carregar perfil:", erro);

    // Mostra mensagem de erro na tela
    document.querySelector(".container").innerHTML =
      "<p>Não foi possível carregar os dados do GitHub.</p>";
  }
}

// Chama a função ao carregar a página
carregarPerfil();
