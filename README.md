# FIFA-Fan-Demo

Interaktive Website und browserbasierte App-Simulation in deutscher Sprache. Fiktive Spiele und ausschließlich synthetische Daten. Keine offizielle FIFA-Anwendung.

- Website: https://jasondieteroesch.github.io/fifa-fan-demo/
- App-Simulation: https://jasondieteroesch.github.io/fifa-fan-demo/app/
- Demo-Steuerung: https://jasondieteroesch.github.io/fifa-fan-demo/studio.html
- Amplitude: EU, Organisation `fifatestdemo`, bestätigtes Projekt `100077748`.

Die ursprüngliche Zahl `100058489` wurde durch die ausdrückliche Bestätigung des in der FIFA-Organisation angezeigten Projekts `100077748` ersetzt.

## Lokal starten

`python3 -m http.server 8080 --bind 127.0.0.1 --directory work/fifa/site`

## Messung

`config.js` enthält ausschließlich die ausdrücklich für den Browser bestimmte öffentliche Projekt-Konfiguration. Keine administrativen Tokens, Secret Keys oder Session-Credentials verwenden.

Control/Treatment aus der Demo-Steuerung sind erzwungene Präsentationen, keine nativen Experimente. Experiment-Exposures werden nicht fingiert. Native Guides und Umfragen benötigen veröffentlichte Amplitude-Assets.

Für einen neuen Durchlauf in der Demo-Steuerung einen frischen Demo-Fan anlegen und Website/App neu öffnen. Web und App teilen dieselbe fiktive Nutzer-ID im Origin-Speicher.
