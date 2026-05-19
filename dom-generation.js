// Kode som genererer brukergrensesnittet

// Dimensjoner
const [x, y] = [16, 16]; // 16 x 16 piksler

// Forhåndsvisning

// Fargepalett
const originalColors = [
    "black",
    "silver",
    "gray",
    "white",
    "maroon",
    "red",
    "purple",
    "fuchsia",
    "green",
    "lime",
    "olive",
    "yellow",
    "navy",
    "blue",
    "teal",
    "aqua",
];

// Generer tabell for forhåndsvisning
for (let i = 0; i < y; i++) {
    const row = preview.insertRow(-1);

    for (let i = 0; i < x; i++) {
        row.insertCell();
    }
}

// Generer tabell for fargepalett
const paletteRow = palette.insertRow(-1);
originalColors.forEach((color) => {
    const colorCell = paletteRow.insertCell();
    colorCell.style.background = color;
});

// Sett en farge som aktiv før brukeren velger en så det kan tegnes med en gang
paletteRow.querySelector("td").classList.add("current");

// Generer tabell for tegning av piksler
for (let i = 0; i < y; i++) {
    const row = pixels.insertRow(-1);

    for (let i = 0; i < x; i++) {
        row.insertCell();
    }
}
