const favorites = [
  {
    name: "Soccer",
    image: "assets/Football_Pallo_valmiina-cropped.jpg",
    alt: "A soccer ball rests on short green grass in an outdoor playing field.",
    credit: "Photo by Pallo_valmiina.jpg / Christopher Bruno",
    source: "https://commons.wikimedia.org/wiki/File:Football_Pallo_valmiina-cropped.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "http://creativecommons.org/licenses/by-sa/3.0/"
  },
  {
    name: "Basketball",
    image: "assets/Basketball_through_hoop.jpg",
    alt: "A basketball going through a hoop",
    credit: "Photo by Airman 1st Class Kerelin Molina",
    source: "https://commons.wikimedia.org/wiki/File:Basketball_through_hoop.jpg",
    license: "public domain"
  },
  {
    name: "Math",
    image: "assets/math.jpg",
    alt: "A graph of an absolute value function drawn on a chalkboard",
    credit: "Photo by Manuelzapata04",
    source: "https://commons.wikimedia.org/wiki/File:Example_absolute_value.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    name: "Snowboarding",
    image: "assets/snowboarding.jpg",
    alt: "A snowboarder riding on a snowy slope in Solden",
    credit: "Photo by Matti Blume",
    source: "https://commons.wikimedia.org/wiki/File:Snowboarding,_Soelden_(P1032626).jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.en"
  },
  {
    name: "Brawl Stars",
    image: "assets/brawl-stars.jpg",
    alt: "A colorful character sculpture outside Supercell's headquarters",
    credit: "Photo by Pekka Vyhtinen",
    source: "https://commons.wikimedia.org/wiki/File:Pelihahmoa_esitt%C3%A4v%C3%A4_patsas_Supercellin_p%C3%A4%C3%A4konttorin_vieress%C3%A4_J%C3%A4tk%C3%A4saarenlaiturilla_2021_(202222;%2BG67803).jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    name: "Photography",
    link: "photography.html",
    image: "assets/photography.jpg",
    alt: "A smartphone camera and camera lens",
    credit: "Photo by Shalini Krishnan",
    source: "https://commons.wikimedia.org/wiki/File:Camera_photography.jpg",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  {
    name: "Skateboarding",
    link: "skate-game.html",
    image: "assets/skateboarding.jpg",
    alt: "A skateboarder performing a trick on a ramp in Mexico City",
    credit: "Photo by Jarek Tuszynski",
    source: "https://commons.wikimedia.org/wiki/File:Skateboarding_at_Mexico_City_-_Flip_-_001.JPG",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
  },
  {
    name: "Mountain Biking",
    image: "assets/mountain-biking.jpg",
    alt: "A mountain biker riding on a forest trail",
    credit: "Photo by Petar Milosevic",
    source: "https://commons.wikimedia.org/wiki/File:Mountain_biking.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/"
  }
];

const favoritesContainer = document.querySelector("#favorites");

favorites.forEach((favorite) => {
  const item = document.createElement("figure");
  item.className = "favorite-item";

  const heading = document.createElement("h3");
  if (favorite.link) {
    const link = document.createElement("a");
    link.className = "button-link";
    link.href = favorite.link;
    link.textContent = favorite.name;
    heading.append(link);
  } else {
    heading.textContent = favorite.name;
  }

  const image = document.createElement("img");
  image.className = "image";
  image.src = favorite.image;
  image.alt = favorite.alt;

  let imageElement = image;
  if (favorite.link) {
    imageElement = document.createElement("a");
    imageElement.href = favorite.link;
    imageElement.append(image);
  }

  const caption = document.createElement("figcaption");
  caption.append(document.createTextNode(`${favorite.credit}, `));

  const sourceLink = document.createElement("a");
  sourceLink.href = favorite.source;
  sourceLink.textContent = "Wikimedia Commons";
  caption.append(sourceLink, document.createTextNode(", "));

  if (favorite.licenseUrl) {
    const licenseLink = document.createElement("a");
    licenseLink.href = favorite.licenseUrl;
    licenseLink.textContent = favorite.license;
    caption.append(licenseLink);
  } else {
    caption.append(document.createTextNode(favorite.license));
  }
  caption.append(document.createTextNode("."));

  item.append(heading, imageElement, caption);
  favoritesContainer.append(item);
});