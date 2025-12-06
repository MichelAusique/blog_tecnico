// Scroll suave en navegación
document.querySelectorAll('.site-nav a').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

document.getElementById("searchInput").addEventListener("keyup", function () {
  const query = this.value.toLowerCase();
  const articles = document.querySelectorAll(".article-card");

  articles.forEach(article => {
    const title = article.querySelector(".post-title").innerText.toLowerCase();
    const content = article.querySelector(".post-content").innerText.toLowerCase();

    if (title.includes(query) || content.includes(query)) {
      article.style.display = "block";
    } else {
      article.style.display = "none";
    }
  });
});

document.querySelectorAll(".tag").forEach(tag => {
  tag.addEventListener("click", () => {
    const selected = tag.dataset.tag.toLowerCase();
    const articles = document.querySelectorAll(".article-card");

    articles.forEach(article => {
      const tagsText = article.querySelector(".tags").innerText.toLowerCase();

      article.style.display = tagsText.includes(selected)
        ? "block"
        : "none";
    });
  });
});


document.getElementById("clearFilter").addEventListener("click", () => {
  document.querySelectorAll(".article-card").forEach(a => {
    a.style.display = "block";
  });
  document.getElementById("searchInput").value = "";
});

document.getElementById("resourceSearch").addEventListener("keyup", function () {
  const query = this.value.toLowerCase();
  const items = document.querySelectorAll(".resource-card");

  items.forEach(item => {
    const text = item.innerText.toLowerCase();
    item.style.display = text.includes(query) ? "flex" : "none";
  });
});

