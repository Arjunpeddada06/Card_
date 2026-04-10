const cardsData = [
  {
    img: "https://picsum.photos/200/150?1",
    title: "Card 1",
    text: "This is a clean and modern card-based user interface. It displays content in a structured and visually appealing way."
  },
  {
    img: "https://picsum.photos/200/150?2",
    title: "Card 2",
    text: "This is a clean and modern card-based user interface. It displays content in a structured and visually appealing way."
  },
  {
    img: "https://picsum.photos/200/150?3",
    title: "Card 3",
    text: "This is a clean and modern card-based user interface. It displays content in a structured and visually appealing way."
  },
  {
    img: "https://picsum.photos/200/150?4",
    title: "Card 4",
    text: "This is a clean and modern card-based user interface. It displays content in a structured and visually appealing way."
  }
];

document.getElementById("btn").addEventListener("click", loadCards);

function loadCards() {
  const container = document.getElementById("container");

  container.innerHTML = "";

  cardsData.forEach(item => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${item.img}" alt="">
      <div class="card-body">
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `;

    container.appendChild(div);
  });
}