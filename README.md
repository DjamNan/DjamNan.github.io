# Portfolio

## Lokaal bekijken

Open een terminal in deze map en run:

    python -m http.server 8000

Ga daarna naar http://localhost:8000. Dubbelklikken op `index.html` werkt ook, maar dan laden de sprintlogs niet.

Online werkt de site op elke statische host, zoals GitHub Pages of Netlify.

## Eerst doen

Zet je zes afbeeldingen in `images/punishing-smart-home/`:
RoomLayout.png, Doorbell.png, InsideRoom.png, SmartPlugs.png, SmartThermostat.gif, BobTalking.gif.
Hoofdletters moeten exact kloppen.

## Een log toevoegen

1. Zet een tekstbestand en de foto's en video's in de map van de sprint, bijvoorbeeld `logs/eye-in-the-sky/sprint-2/`.
2. Gebruik deze opbouw (UTF-8). Zet een `photo:` of `video:` regel precies waar het beeld moet komen:

        title: Eerste prototype
        date: 30 November 2026

        Tekst voor de foto.

        photo: prototype.jpg | Het eerste prototype

        Tekst tussen de foto en de video.

        video: demo.mp4 | De eerste test

        Tekst na de video.

3. Voeg de bestandsnaam toe in `js/data.js`:

        { id: "sprint-2", name: "Sprint 2", logs: ["log-1.txt", "log-2.txt"] }

De logs verschijnen in de volgorde van de lijst.

## Titels en koppen

Zet een van deze tekens, gevolgd door een spatie, aan het begin van een regel:

    # Hoofdtitel
    ## Kop 1
    ### Kop 2

Dit werkt in logbestanden en in de `text`-lijsten in `js/data.js`:

    text: [
        "## Aanpak",
        "Tekst onder de kop."
    ]

De `title:` regel bovenaan een log heeft dezelfde grootte als `# Hoofdtitel`, dus gebruik een van de twee.

## Foto's en video's in projectteksten

In `js/data.js` is elk item in `text` een alinea, een foto of een video. Het pad begint hier bij de hoofdmap:

    text: [
        "Eerste alinea.",
        "photo: images/eye-in-the-sky/opstelling.jpg | De opstelling",
        "Tweede alinea.",
        "video: images/eye-in-the-sky/demo.mp4 | Demo"
    ]

## Videoformaten

- Gebruik MP4 (H.264). Een `.mov` van een telefoon speelt niet in elke browser.
- Het onderschrift na `|` mag je weglaten.
- Grote video's kun je beter op YouTube zetten, ook als verborgen video: `video: https://youtu.be/VIDEO_ID | Demo`
- Met `python -m http.server` werkt vooruit- en terugspoelen niet altijd, en Safari speelt de video dan mogelijk niet af. Test dat online.

## Een sprint toevoegen

Maak een map `logs/eye-in-the-sky/sprint-4/` en voeg in `js/data.js` een regel toe bij `sprints`. De `id` is gelijk aan de mapnaam.

## Teksten en projecten

Alles staat in `js/data.js`. Vervang de teksten die met `[Placeholder]` beginnen; de gele markering verdwijnt dan vanzelf. Een nieuw project is een extra blok in `projects`.

## Bestanden

    index.html        opbouw van de pagina
    css/styles.css    vormgeving
    js/data.js        alle inhoud
    js/views.js       pagina's
    js/logs.js        sprinttabbladen en logs
    js/media.js       koppen, foto's en video's in tekst
    js/gallery.js     afbeeldingen bekijken
    js/terminal.js    terminalcommando's
    js/router.js      navigatie
    js/dom.js         hulpfuncties
