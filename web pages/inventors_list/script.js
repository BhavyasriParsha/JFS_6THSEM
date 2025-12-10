const info = {
  dennis: {
    name: "Dennis Ritchie",
    image: "https://upload.wikimedia.org/wikipedia/commons/2/23/Dennis_Ritchie_2011.jpg",
    text: "Dennis Ritchie invented the C programming language and co-developed the Unix operating system. His work has influenced almost all modern programming languages."
  },
  james: {
    name: "James Gosling",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/James_Gosling_2008.jpg",
    text: "James Gosling is known as the father of Java. He created Java at Sun Microsystems in 1995, revolutionizing cross-platform programming."
  },
  guido: {
    name: "Guido van Rossum",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/66/Guido_van_Rossum_OSCON_2006.jpg",
    text: "Guido van Rossum created Python in 1991. Python is now one of the most widely used languages in AI, web development, and automation."
  },
  brendan: {
    name: "Brendan Eich",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/05/Brendan_Eich_Mozilla_Foundation_official_photo.jpg",
    text: "Brendan Eich created JavaScript in just 10 days in 1995. JavaScript is the backbone of interactive web development today."
  }
};

function showInventor() {
  const key = document.getElementById("inventorSelect").value;
  const img = document.getElementById("inventorImg");
  const name = document.getElementById("inventorName");
  const text = document.getElementById("inventorInfo");

  if (info[key]) {
    img.src = info[key].image;
    name.textContent = info[key].name;
    text.textContent = info[key].text;
  }
}
