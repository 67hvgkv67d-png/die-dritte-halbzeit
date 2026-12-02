# Dynamo Dresden – Die dritte Halbzeit

**Fußball war gestern.** Ein inoffizielles satirisches 2D-Arcade-Spiel für eine Person. Du spielst ein Mitglied einer fiktiven gewaltbereiten Dresdner Clique. Ihr Maßstab ist der Ruf in der Gruppe. Nach dem Abpfiff stehen daneben die geschädigten Personen, das Gemeinwohl und die verlorene Sendezeit.

## Starten

Auf dem Mac den Projektordner vollständig behalten und **index.html** per Doppelklick im Browser öffnen. Auf einem Smartphone die statisch gehostete Spieladresse im Browser öffnen. Während der Runde füllt der Vorplatz den Browserbereich. Ziehe links am virtuellen Joystick und tippe rechts mit dem zweiten Finger auf Aktion.

Für einen Test am Handy im selben WLAN kann ein Rechner mit Python im Projektordner vorübergehend `python3 -m http.server 8000` ausführen. Auf dem Handy `http://<LAN-IP-des-Rechners>:8000/` öffnen. Strg+C beendet die Freigabe. Der Server liefert die statischen Dateien aus. Die Simulation läuft vollständig auf dem jeweiligen Gerät.

## Einen Spieltag spielen

Der gelbe Pfeil markiert deine Figur. Laufe nah an Hooligans mit einem gelben Pluszeichen vorbei, damit sie sich dir anschließen. Bis zu drei folgen dir. Steht ein Crew-Mitglied beim Treffer nah genug, schlägt es mit. Die Trefferanzeige markiert den Beitrag mit „Crew“. Bewege dich zwischen Gästefans mit blau-weißen Schals und gestreiften Trikots, friedlichen Heimfans, Passanten, Clique, Presse, Ordnern und Polizeifiguren. Der Vorplatz ist frei erfunden. Eine Runde umfasst 60 Spielsekunden oder drei Kontrollen.

| Eingabe | Bewegung | Comic-Schlag / beim Spruchband mitgrölen | Pause / weiter |
| --- | --- | --- | --- |
| Tastatur | WASD oder Pfeile | Leertaste | P oder Escape |
| Handy | Virtueller Joystick | Aktion | Pause |
| Standard-Gamepad | Linker Stick oder Steuerkreuz | Unterer Aktionsknopf (A / Kreuz) | Start / Menü |

Im Start- und Abschlussmenü startet auch der untere Gamepad-Knopf eine Runde. Der Browser muss den Controller erkennen. Für Controller auf Mobilgeräten ist eine HTTPS-Spieladresse sinnvoll. Beim Fensterwechsel pausiert das Spiel. Einstellungen umfassen Tastenbelegung, Spieltempo, Lautstärke, Musik, Effekte, Erschütterungen und Trefferstern. Bei doppelter Tastenbelegung tauschen die beiden Aktionen ihre Tasten. Einstellungen bleiben lokal gespeichert, soweit der Browser dies erlaubt.

### Was die Clique zählt

| Geschehen | Szenereputation | Gemeinwohl |
| --- | ---: | ---: |
| Comic-Treffer gegen einen Gästefan | +25 | −7 |
| Anderer gewerteter Comic-Treffer | +10 | −5 |
| Cliquenmitglied bejubelt den Treffer | zusätzlich +5 bis +20 | im Treffer enthalten |
| Beim diskriminierenden Spruchband mitgrölen | +20 | −8 |
| Crew-Mitglied schlägt mit | zusätzlich +5 | zusätzlich −2 |
| Polizeikontrolle | −30 | 0 |

Jeder weitere bejubelte Treffer innerhalb von fünf Spielsekunden steigert den Bonus um fünf bis maximal 20 Punkte. Eine Kontrolle beendet die Serie. Zu Beginn liegt das Gemeinwohl bei 100. Nach zehn Spielsekunden entrollt die Clique ihr erstes Spruchband in der Mitte des Platzes. Du kannst innerhalb von sieben Sekunden einstimmen oder weitergehen. Im Ticker steht, gegen wen das Banner gerichtet ist. Die fiktiven Episoden greifen Sexismus, Queerfeindlichkeit und Rassismus auf. Bei 75 Gemeinwohlpunkten oder weniger wird ein Tribünenabschnitt gesperrt. Friedliche Fans drehen um und verlassen sichtbar den Vorplatz. Die Regenbogenfahne macht das queerfeindliche Spruchband auf dem Platz erkennbar. Ein Treffer in Sichtweite der Presse wird fotografiert. Die Schlussbilanz zählt die Fotos und die umgekehrten Fans. Das Spiel zitiert die Parolen nicht. Vorfälle unterbrechen die Übertragung des fiktiven Fanradios. Sich überschneidende Unterbrechungen zählen in der Bilanz nur einmal.

Am Sendewagen arbeiten eine Reporterin mit Kopftuch und eine Kollegin im Rollstuhl. Sie gehören zum Alltag dieses Spieltags. Die Regeln bewerten Handlungen und Spielrollen. Behinderung, Religion, Hautfarbe und Geschlecht verändern die Punktevergabe nicht. Fahndung reicht von null bis fünf. Die satirischen Polizeifiguren wechseln zwischen Streife, Ignorieren und Verfolgung.

## Recherchehintergrund · Stand 2. Dezember 2026

- Ende November berichtete AP über Durchsuchungen und Ermittlungen gegen Angehörige von „Ultras Dynamo“. Gegenstand ist unter anderem der Verdacht der Beteiligung an einer kriminellen Vereinigung. Der Stand ist ein Ermittlungsverfahren. Der im Spiel erfundene Zusammenhang zwischen Gewalt und Anerkennung knüpft an das von der Staatsanwaltschaft beschriebene mutmaßliche Streben nach Respekt und Einschüchterung an. [Associated Press](https://apnews.com/article/d43bc4134051d06d61ac10258ad4b4a1) · [Ermittlungsstand der Staatsanwaltschaft](https://medienservice.sachsen.de/medien/news/1101527)
- Queer.de berichtete über die Anklage im Zusammenhang mit herabwürdigenden Spruchbändern beim Spiel gegen Aue im März 2023. Ein früheres DFB-Sportgerichtsurteil dokumentiert auch sexistische Banner. Diese Vorfälle bilden den Hintergrund für die fiktive Entscheidung am Spruchband. Die Rollen am Fanradio sind erfunden. [Bericht von queer.de](https://www.queer.de/detail.php?article_id=48513) · [DFB-Sportgericht, 21. November 2019](https://www.dfb.de/fileadmin/_dfbdam/215106-21.11.2019_SG_Dynamo_Dresden.pdf)

- Nach den Ausschreitungen beim Heimspiel gegen Hertha BSC im April 2026 wurde das Spiel für 19 Minuten unterbrochen. Der DFB verhängte Geldstrafen und einen teilweisen Zuschauerausschluss. Die Sportschau berichtete auch über das bestätigte Urteil und die Folgen für den nächsten Heimauftakt. Die fiktive Blocksperre im Spiel greift diese Folgen auf. [DFB-Sportgericht](https://www.dfb.de/news/geldstrafen-zuschauerteilausschluss-und-auflagen-fuer-dresden-und-hertha/) · [Sportschau](https://www.sportschau.de/regional/mdr/dynamo-dresden-hertha-teilausschluss%2Cdfb-bundesgericht-102.html)
- Beim Heimspiel gegen Düsseldorf im November 2025 beleidigte ein Zuschauer den Fortuna-Spieler Emmanuel Iyoha rassistisch. Das fiktive Spruchband gegen einen Gästespieler greift das Thema auf. [DFB zum Rassismusvorfall](https://www.dfb.de/news/lob-fuer-schiedsrichter-und-vereine-nach-rassismusvorfall-in-2-bundesliga/)

## Aufbau und technische Entscheidungen

| Datei | Aufgabe |
| --- | --- |
| index.html, css/game.css | Deutsche Oberfläche, Touch-Bedienung, responsive Kameraansicht und Dialoge |
| js/model.js | Welt in logischen Pixeln, Rollen, Eingaben pro Simulationsschritt, Zeit, Punkte und Ereignisse |
| js/art.js | Einmalig gezeichnete Stadionkulisse, pro Frame sortierte Pixel-Figuren, Kamera und Animationen |
| js/audio.js, audio/anpfiff.wav | Eigene Web-Audio-Klänge, Chiptune, abstrakte Stadiongeräusche und lokal mit Kokoro Martin erzeugte Ansage |
| js/app.js | Menüs, Eingabegeräte, Einstellungen, Audio und Animationsschleife |
| tests/model.cjs | Automatisierte Tests der Spielregeln mit dem Node-eigenen Testrunner |

Klassische Skripte laden in definierter Reihenfolge und funktionieren auch über file://. Das Spiel braucht weder Build-Schritt noch CDN, externe Schriftarten, Engine oder Backend. Die Pixelgrafik entsteht aus eigens gezeichneten Canvas-Formen. Es werden keine Vereinslogos und keine übernommenen Spielgrafiken verwendet. Das Modell verarbeitet dieselben Bewegungs- und Aktionswerte für alle Eingabegeräte. Spieltempo skaliert Bewegung, Abklingzeiten und Rundenuhr gemeinsam.

Für weitere Schauplätze können zunächst Rollenaufstellung, Weltgrenzen und Kulissenzeichnung aus model.js und art.js in eigene Leveldefinitionen verlagert werden. Der aktuelle Stand enthält einen vollständigen Stadionvorplatz.

## Test und Veröffentlichung

Die im Startmenü sichtbare Versionsnummer steht in der Masthead-Zeile von index.html. Bei einer neuen Veröffentlichung dort erhöhen und die Einzeldatei bei Bedarf neu erzeugen.

Im Projektordner `node --test tests/model.cjs` ausführen. Der Test umfasst Rundendauer, Weltgrenzen, Abklingzeit, Nachrücken, Cliquenbonus, Spruchband-Entscheidung und die dritte Kontrolle. Node wird nur für diesen Test benötigt.

Für GitHub Pages die Projektdateien einschließlich audio/, css/, js/ und .nojekyll in ein GitHub-Repository übernehmen. Als Pages-Quelle den Branch main und das Stammverzeichnis wählen. Alle Asset-Pfade sind relativ, auch für eine Projektseite unter /repository-name/. Das Projekt wurde lokal vorbereitet. Eine öffentliche Spieladresse entsteht erst durch die Veröffentlichung.
