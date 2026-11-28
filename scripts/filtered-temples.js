const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    templeName: "Logan Utah",
    location: "Logan, Utah, United States",
    dedicated: "1884, May, 17",
    area: 119619,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/logan-utah/400x250/logan-temple-768119-wallpaper.jpg"
  },
  {
    templeName: "Campinas Brazil",
    location: "Campinas, São Paulo, Brazil",
    dedicated: "2002, May, 17",
    area: 48100,
    imageUrl:
      "https://www.churchofjesuschrist.org/imgs/8540649d4237393e9b6ae327ab4aac3992f62bd9/full/!1200,/0/default"
  },
  {
    templeName: "Bern Switzerland",
    location: "Münchenbuchsee, Bern, Switzerland",
    dedicated: "1955, September, 11",
    area: 35546,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/bern-switzerland/400x250/bern-switzerland-temple-lds-784288-wallpaper.jpg"
  }
];

const templesContainer = document.querySelector("#temples-container");
const pageHeading = document.querySelector("#page-heading");
const navLinks = document.querySelectorAll("#nav-menu a");
const menuButton = document.querySelector("#menu-button");
const navMenu = document.querySelector("#nav-menu");

function getDedicationYear(dedicatedString) {
  const yearPart = dedicatedString.split(",")[0];
  return parseInt(yearPart, 10);
}

function createTempleCard(temple) {
  const card = document.createElement("article");
  card.classList.add("temple-card");

  const name = document.createElement("h2");
  name.textContent = temple.templeName;

  const location = document.createElement("p");
  location.innerHTML = `<strong>Location:</strong> ${temple.location}`;

  const dedicated = document.createElement("p");
  dedicated.innerHTML = `<strong>Dedicated:</strong> ${temple.dedicated}`;

  const area = document.createElement("p");
  area.innerHTML = `<strong>Area:</strong> ${temple.area.toLocaleString()} sq ft`;

  const image = document.createElement("img");
  image.src = temple.imageUrl;
  image.alt = `${temple.templeName} Temple`;
  image.loading = "lazy";

  card.append(name, location, dedicated, area, image);
  return card;
}

function displayTemples(filteredTemples) {
  templesContainer.innerHTML = "";

  filteredTemples.forEach((temple) => {
    const card = createTempleCard(temple);
    templesContainer.appendChild(card);
  });
}

function setActiveLink(selectedLink) {
  navLinks.forEach((link) => {
    link.classList.remove("active");
  });
  selectedLink.classList.add("active");
}

function handleFilterSelection(filterType, selectedLink) {
  let results = temples;
  let headingText = "Home";

  if (filterType === "old") {
    results = temples.filter((temple) => getDedicationYear(temple.dedicated) < 1900);
    headingText = "Old Temples";
  } else if (filterType === "new") {
    results = temples.filter((temple) => getDedicationYear(temple.dedicated) > 2000);
    headingText = "New Temples";
  } else if (filterType === "large") {
    results = temples.filter((temple) => temple.area > 90000);
    headingText = "Large Temples";
  } else if (filterType === "small") {
    results = temples.filter((temple) => temple.area < 10000);
    headingText = "Small Temples";
  }

  pageHeading.textContent = headingText;
  setActiveLink(selectedLink);
  displayTemples(results);
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const filterType = link.dataset.filter;
    handleFilterSelection(filterType, link);

    if (navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
});

if (menuButton && navMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

function updateFooterDates() {
  const yearSpan = document.querySelector("#current-year");
  const lastModifiedParagraph = document.querySelector("#last-modified");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  if (lastModifiedParagraph) {
    lastModifiedParagraph.textContent = `Last Modified: ${document.lastModified}`;
  }
}

displayTemples(temples);
updateFooterDates();