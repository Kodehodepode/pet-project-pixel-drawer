// Her bruker jeg en mutation-observer for å reagere på endringer i tabellen som tegnes på,
// og reflekterer disse endringene i forhåndsvisningen.

// En mutation-observer sitter i bakgrunnen og følger med på endringer i et element det "overvåker" og trigger våre egne
// event-handlers ved endringer.

const previewGenerator = new MutationObserver((mutations, observer) => {
    // Her ville vi normalt teste hvilken mutasjon som har forekommet, men det har vi kontroll på og hopper over

    // For å reflektere endringer på riktig sted, må jeg finne ut hvor i tabellen nåværende endring skjer
    const target = mutations[0].target;
    const tr = target.parentElement;
    const tbody = tr.parentElement;

    const column = Array.from(tr.children).indexOf(target);
    const row = Array.from(tbody.children).indexOf(tr);

    // Kopier bakgrunnsfargen til forhåndsvisningstabellen
    preview.querySelector("tbody").children[row].children[
        column
    ].style.background = target.style.background;
});

// Registrer oberver på attributter (vi bryr oss kun om endringer på style-attributten)
previewGenerator.observe(pixels, {
    attributes: true,
    childList: false,
    subtree: true,
});
