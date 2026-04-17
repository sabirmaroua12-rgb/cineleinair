 const container = document.getElementById("movies");
const query = "horror";

fetch(`https://api.tvmaze.com/search/shows?q=${query}`)
  .then(res => res.json())
  .then(data => {

    container.innerHTML = "";

    data.slice(0, 8).forEach(item => {
      const show = item.show;

      const title = show.name;
      const image = show.image?.medium || "https://via.placeholder.com/210x295";
      const rating = show.rating?.average || "N/A";

      const card = `
        <div class="film">
            <img src="${image}" alt="${title}">
            <p><strong>${title}</strong></p>
            <p class="rating">⭐ ${rating}</p>
        </div>
      `;

      container.innerHTML += card;
    });

  })
  .catch(err => console.log(err));