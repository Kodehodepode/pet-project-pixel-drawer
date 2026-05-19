// Sett nåværende farge når brukeren klikker på en palett-celle
palette.addEventListener("click", (event) => {
    if (event.target.tagName === "TD") {
        // Fjern eventuell .current klasse fra andre celler
        palette.querySelectorAll("TD").forEach((element) => {
            element.classList.remove("current");
        });
        event.target.classList.add("current");
    }
});

// Registrer en event-listener på hele piksel-tabellen, som registrerer klikk og fargelegger celler
pixels.addEventListener("click", (event) => {
    // Ignorer klikk som faller igjennom og treffer tabellen heller enn cellene
    if (event.target.tagName !== "TD") {
        return;
    }

    // Håndter eventen her, ikke la den "boble oppover" til andre eventuelle handlers
    //event.stopPropagation();

    // Sett bakgrunnen til nåværende valgt farge igjennom å finne hvilken celle i palett-tabellen som er .current
    event.target.style.background =
        paletteRow.querySelector(".current").style.background;
});

pixels.addEventListener("mousedown", (event) => {
    /* For å kunne klikke, dra, og "male" mens brukeren drar, oppretter jeg en "mousemove" event-handler ved museklikk,
    som slettes når brukeren slipper museknappen, og som maler underliggende elementer. */

    // handleren som håndterer musebevegelse forhåndsdeklarerers / gis et navn, for å kunne fjernes senere
    const mouseMoveHandler = (event) => {
        // Finn ut hva som befinner seg under musen
        const element = document.elementFromPoint(event.clientX, event.clientY);
        // Ignorer annet enn tabell-celler
        if (element.tagName != "TD") {
            return;
        }

        // Sett bakgrunnen til nåværende valgt farge igjennom å finne hvilken celle i palett-tabellen som er .current
        element.style.background =
            paletteRow.querySelector(".current").style.background;
    };
    pixels.addEventListener("mousemove", mouseMoveHandler);
    /*
    // Avregistrer event-handleren når brukeren slipper musen
    pixels.addEventListener("mouseup", (event) => {
        pixels.removeEventListener("mousemove", mouseMoveHandler);
    });
*/
    // Dersom event handleren er på tabellen låses musen i tegne-modus dersom brukeren beveger musen ut av tabellen,
    // og slipper musen utenfor
    document.addEventListener("mouseup", (event) => {
        pixels.removeEventListener("mousemove", mouseMoveHandler);
    });
});

// Unngå drag-modus som fører til samme glitch som når musen beveges utenfor tabellen før den slippes
pixels.addEventListener("dragstart", (event) => {
    event.preventDefault();
});
