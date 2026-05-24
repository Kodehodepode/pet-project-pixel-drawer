# Pixel Drawer

En enkel app som demonstrerer bruk av `Mutation Observers` og enkel DOM-manipulering.

## Struktur

Appen består av tre hoved-deler. Alle delene er tabeller, hvor hver celle utgjør en piksel i bildet med en farge som avgjøres av `background-color` css-regelen for cellen.

### Forhåndsvisning

Forhåndsvisningen er en bitteliten tabell øverst til høyre, forminsket for å gi pikslene litt mer naturlig størrelse. Tabellen oppdateres automatisk når brukeren gjør endringer på tegnebrett-tabellen lengre ned på siden. Dette oppnås ved å registrere en `Mutation Observer` på tegnebrettet og `event handlers` som reflekterer endringer i `background-color` på cellene i tegnebrettet over til cellene i forhåndsvisningen.

Tabellen har ID og variabelnavn `preview` i koden.

### Fargevelger

Fargevelgeren er en enkeltrads tabell med de 16 opprinnelige css-fargene. Når brukeren trykker på en celle får den igjennom `classList.add` tilegnet klassen `.current`, og andre celler mister eventuelt denne klassen.

Tabellen har ID og variabelnavn `palette` i koden.

### Tegnebrett

Hovedtabellen, "tegnebrettet" har større celler enn forhåndsvisningen og et grått rutenett. Brukere kan klikke, eller klikke og dra, for å tegne i tabellen. Klikk håndteres av en `click` handler, og dra håndteres av en `mousemove` handler som registreres når brukeren trykker på musen (`mousedown`) og slettes når brukeren slipper knappen (`mouseup`).

Når celler fargelegges, hentes fargen ved å lese bakgrunnen til den cellen i fargevelgeren som har `.current` klassen.

Tabellen har ID og variabelnavn `pixels` i koden.

## Filer

| Filnavn               | Innhold                                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| dom-generation.js     | Bygger tabellenes celler i en løkke. For enkelhets skyld siden det er mange celler, og for å kunne senere endre bredde/høyde. |
| preview-generation.js | Registrerer `Mutation Observer` på tegnebrett-tabellen og handlere som oppdaterer forhåndsvisningen.                          |
| user-interaction.js   | Registrerer `event handlers` for å håndtere museklikk, og dra og slipp.                                                       |
| index.html            | Grunnleggende HTML struktur før generering av celler.                                                                         |
| style.css             | Styling for layout, outline rundt valgt farge, etc.                                                                           |
