# Changelog

## 5.9.38.1

- Локальные функции доступны без подписки и проверки лицензии.
- Убраны встроенные ключи внешних сервисов. Свой ключ ИИ можно указать в настройках.
- Для автоматического продления объявлений нужно включить соответствующую настройку.

## 5.9.38
* Verbesserung: Die Nutzungsstatistik, die du in den Einstellungen abschalten kannst, sendet statt der Adresse einer Seite nur noch ihre Art (etwa „Anzeige“ oder „Nachrichten“), also keine Anzeigennummern, Unterhaltungen oder Suchbegriffe mehr
* Verbesserung: Bei PRO-Konten erfasst sie jetzt grob, wie Paket und Sichtbarkeitspaket ausgelastet sind (nur Stufen und Zahlen)

## 5.9.37
* Verbesserung: Das Fenster „Was ist neu?“ öffnet sich nur noch, wenn eine Version neue Funktionen bringt. Kleine Verbesserungen und Korrekturen zeigt es dann gesammelt mit

## 5.9.36
* Verbesserung: Wird deine Lizenz in einem anderen Browser aktiviert, sagt dir das Dashboard, warum du hier abgemeldet wurdest, und du kannst sie mit einem Klick wieder hier aktivieren

## 5.9.35
* Verbesserung: Der Hinweis auf Aktionen erscheint nicht auf Geräten, auf denen schon eine Lizenz aktiv war

## 5.9.34
* NEU: Nutzer ohne Abo sehen bei Aktionen einmal einen Hinweis im Dashboard, der sich wegklicken lässt
* Verbesserung: Business 50 mit Monatszahlung bekommt im Dashboard das Angebot zur Jahreslizenz mit 2 geschenkten Monaten

## 5.9.33
* Verbesserung: Mehrfachbearbeitung im Inventar: Telefonnummern lassen sich bei allen ausgewählten Artikeln auf einmal entfernen, und eine neu eingetragene Nummer wird in der Anzeige auch gezeigt
* FIX: Gewerbliche Konten: Nach dem Laden eines Artikels ins Anzeigenformular lässt sich die Telefonnummer wieder eintragen, ändern und entfernen
* FIX: Business Portal: In der neuen Tabellenansicht von „Meine Anzeigen“ steht die Kleinanzeigen-Enhanced-Leiste wieder in voller Breite unter der Überschrift statt schmal und hochkant daneben

## 5.9.32
* Verbesserung: Kleinanzeigen-Enhanced fragt bei der Installation nicht mehr nach dem Zugriff auf alle Websites. Wer einen Feed, Shop oder Import mit Bildern von anderen Websites einrichtet, erlaubt den Zugriff nur auf genau diese Websites, einmal mit einem Klick
* Verbesserung: Feed, Shop und Import inserieren keine Anzeigen ohne Bilder mehr, wenn der Zugriff auf die Website mit den Bildern fehlt, sondern sagen, was fehlt
* FIX: Business Portal: In der neuen Tabellenansicht von „Meine Anzeigen“ stehen „Speichern“ und „Auf anderen Plattformen veröffentlichen“ wieder an jeder Anzeige

## 5.9.31
* FIX: Feed-Import: Eine doppelte ID im Feed stoppt nicht mehr den ganzen Abgleich – aus dem Feed entfernte Produkte werden wieder gelöscht
* FIX: Feed-Import: „Mit KI inserieren (Auswahl)“ legt für Produkte, die schon eine Anzeige haben, keine zweite mehr an
* Verbesserung: Feed-Import: Bevor mehr als die Hälfte der verknüpften Anzeigen gelöscht oder pausiert wird, fragt der Abgleich nach
* FIX: Feed-Auto-Sync läuft nach einer korrigierten Produkt-ID wieder von selbst an, ohne dass der Feed-Import geöffnet werden muss
* Verbesserung: KI-Funktionen sind besser gegen fremde Nutzung abgesichert

## 5.9.30
* FIX: Neue Auto-, Motor- und Immobilienanzeigen von Privatkonten gehen wieder online – Kleinanzeigen fragt dort seit Kurzem nach einem Paket, Kleinanzeigen-Enhanced wählt jetzt das kostenlose Basis-Paket

## 5.9.29
* NEU: Version 6 jetzt als Beta testen – alle Infos und die Installation unter kleinanzeigen-enhanced.de/v6. Mit einer Lizenz Privat oder Business gilt deine Lizenz dort schon

## 5.9.28
* FIX: Bei vielen Lizenzprüfungen kurz hintereinander wurdest du teils von deiner Lizenz abgemeldet
* Verbesserung: Hintergrundaufgaben laufen zuverlässiger

## 5.9.27
* NEU: In der Mehrfachbearbeitung lassen sich bei gewerblichen Anzeigen Gewährleistung, Zustandshinweise, Produkthersteller sowie Warn- und Sicherheitshinweise für viele Anzeigen auf einmal setzen – neue Hersteller legst du direkt dort an. Anzeigen, deren Kategorie diese Angaben bei Kleinanzeigen nicht hat, werden dabei übersprungen
* NEU: Standardwerte für Produktsicherheit und Gewährleistung neuer gewerblicher Anzeigen in den Einstellungen unter „Profil“ (Hersteller, Gewährleistung, Warnhinweise)
* FIX: Beim Bearbeiten gewerblicher Anzeigen gingen die Angaben zu Produktsicherheit, Gewährleistung und Grundpreis verloren – betroffen waren Einzel- und Mehrfachbearbeitung sowie der Abgleich mit Shop oder Feed

## 5.9.26
* FIX: Beim Öffnen eines Artikels über „Meine Anzeigen“ kamen die Fotos bei Kleinanzeigen teils nur unscharf in Miniaturgröße an
* FIX: Bei der Übernahme von Willhaben kamen die Fotos nur in kleiner Auflösung an

## 5.9.25
* FIX: „Im Editor öffnen“ im Feed-Import zeigte den Ort des Kontos statt der PLZ aus dem Feed und ließ den Partner-Link weg
* FIX: Bei der Übertragung zu Quoka ohne Bilder erschien ein Hinweis, man solle zuerst eine Kategorie wählen

## 5.9.24
* NEU: Vorbereitung auf Version 6 – die Beta startet erst in einigen Wochen und ist noch nicht verfügbar. Wer sie dann neben Version 5 testet, kann Version 5 von dort aus pausieren: Autoresponder, Kalender, automatisches Verlängern, Suchaufträge sowie Shop- und Feed-Abgleich ruhen, damit nichts doppelt passiert. Solange die Pause läuft, zeigt das Kleinanzeigen-Enhanced-Symbol in der Browserleiste ein Pausezeichen, und im Dashboard bringt „Version 5 wieder aktivieren“ alles zurück, ohne verpasste Termine nachzuholen. Bis dahin ändert sich nichts
* FIX: Bei vollem PRO-Paket hieß es, eine andere Anzeige müsse offline gehen – deaktivierte Anzeigen zählen aber mit, Platz schafft nur das Löschen einer Anzeige oder ein größeres Paket
* FIX: Die Startseite kündigte bei gewerblichen Paketen Gebühren für weitere Anzeigen an, obwohl Kleinanzeigen am Paketlimit das Inserieren sperrt

## 5.9.23
* FIX: Lehnte Kleinanzeigen eine Anzeige ab, erschien beim Inserieren nur „Error: Invalid response.“ – jetzt steht dort der Grund von Kleinanzeigen, und er landet im Diagnosebericht
* FIX: Die automatische Kategorie-Erkennung für Kleinanzeigen funktionierte nicht mehr zuverlässig – betroffen waren unter anderem Übertragungen von anderen Plattformen und Vorlagen
* FIX: Die Hilfe beschrieb „Lizenz aktivieren" oben rechts im Dashboard, der Knopf sitzt aber oben links
* FIX: Manche Unterhaltungen ließen sich nicht als PDF speichern und meldeten fälschlich ein Login-Problem – jetzt wird der im Dashboard gespeicherte Verlauf genutzt
* FIX: Im Nachrichten-PDF stehen Nachrichten jetzt genau so, wie sie geschrieben wurden, und ein nicht ladbares Bild bricht den Export nicht mehr ab
* FIX: Im Nachrichten-PDF erscheint die Bewertungsbitte von Kleinanzeigen als Hinweiszeile statt als leere Nachricht der Gegenseite

## 5.9.22
* FIX: Übertragungen zu eBay mit Bildern funktionieren auch nach dem 30.09.2026 weiter – eBay schaltet an diesem Tag den bisherigen Bild-Upload ab

## 5.9.21
* NEU: „Fehlende Bilder wiederherstellen" holt die Bilder jetzt auch aus dem verknüpften Shop-Produkt (Shopify, WooCommerce, Shopware), eine Kopie im Inventar ist dafür nicht mehr nötig – vor dem Start lassen sich Bildquelle und Abgleich der Bildanzahl wählen, die Auswahl wird gemerkt
* NEU: Filter „Warten auf Rückmeldung" im Postfach zeigt nur Unterhaltungen, in denen du zuletzt geschrieben hast und die Antwort noch aussteht
* FIX: Die Übertragung zu Vinted brach mit „Element #price nicht gefunden" ab – Vinted zeigt das Preisfeld erst nach der Kategoriewahl, der Preis wird jetzt danach eingetragen, bei manueller Kategoriewahl automatisch nachgetragen

## 5.9.20
* FIX: Anzeigen von Willhaben ließen sich nicht zu Kleinanzeigen übertragen, weil angeblich Postleitzahl und Ort fehlten – verwendet wird jetzt immer die in den Einstellungen hinterlegte Postleitzahl
* Verbesserung: Bei der Postleitzahl in den Einstellungen und vor der Übertragung von Willhaben steht jetzt, dass Kleinanzeigen nur deutsche Postleitzahlen akzeptiert
* FIX: Die Merkliste im Dashboard blieb leer, obwohl auf kleinanzeigen.de Anzeigen gemerkt waren
* FIX: Von der Merkliste entfernte Anzeigen waren in Suchergebnissen weiter als gemerkt markiert
* FIX: Suchaufträge meldeten neue Anzeigen, obwohl keine hinzugekommen waren
* FIX: Ein Wechsel des Kleinanzeigen-Kontos wurde auf den neuen Kleinanzeigen-Seiten (Anzeigenformular, Business-Portal) nicht erkannt, sodass Nachrichten und Anzeigen des vorherigen Kontos stehen blieben

## 5.9.19
* NEU: „Fehlende Bilder aus dem Inventar wiederherstellen" kann auf Wunsch auch die Bildanzahl abgleichen – bei Anzeigen mit weniger Bildern als ihr verknüpfter Artikel werden die Bilder dann ebenfalls komplett durch die des Artikels ersetzt (Schalter in den Anzeigen-Einstellungen)
* NEU: Ist das Kleinanzeigen-Konto erst wenige Tage alt, weisen kleinanzeigen.de und das Dashboard darauf hin, vorerst nur die manuellen Funktionen zu nutzen und automatisches Inserieren, Bearbeiten und Übertragungen zurückzustellen – Kleinanzeigen sperrt neue Konten sonst schnell
* NEU: Spalte „Käufe" in der Anzeigen-Tabelle zeigt gebuchte Hervorhebungen (Hochschieben, Highlight, TOP-Anzeige, Galerie, dauerhafte Features) als Symbole mit Restlaufzeit, und der neue Filter „Hervorhebung" neben den Status-Buttons blendet nur hervorgehobene, nicht hervorgehobene oder Anzeigen mit einer bestimmten Hervorhebung ein – enthalten ab Business 200
* FIX: Dauerhafte TOP-Anzeigen aus dem PRO-Paket erschienen in der Spalte „Käufe" nicht
* Verbesserung: „Dashboard" im Kleinanzeigen-Menü und der Klick auf eine Benachrichtigung wechseln in den bereits offenen Dashboard-Tab, statt jedes Mal einen neuen zu öffnen – Strg-/Cmd-Klick öffnet weiterhin einen weiteren Tab
* FIX: Bei einer Störung von Vinted erschien der Störungs-Hinweis auf der Fehlerseite „Server error" nicht
* Verbesserung: Scheitert eine geplante Anzeige im Kalender an der fehlenden Kleinanzeigen-Anmeldung, steht dort jetzt ein verständlicher Hinweis mit Link zu kleinanzeigen.de statt „no-csrf"

## 5.9.18
* FIX: „Im Inventar speichern" ersetzte bei Anzeigen, deren Bilder auf Kleinanzeigen teilweise fehlen, die vollständige lokale Bildkopie des Artikels durch die wenigen noch ladbaren Bilder. Eine vorhandene größere Kopie bleibt jetzt erhalten
* NEU: „Fehlende Bilder aus dem Inventar wiederherstellen" in den Anzeigen-Einstellungen – ersetzt fehlende Bilder auf Kleinanzeigen durch die gespeicherten Bilder des verknüpften Artikels, ohne Neu-Inserieren

## 5.9.17
* FIX: Nach der Mehrfachbearbeitung zeigten Anzeigen auf Kleinanzeigen nur noch leere Bildplatzhalter, und das Übernehmen ins Inventar scheiterte mit „Bilder konnten nicht heruntergeladen werden"
* Verbesserung: Beim Übernehmen ins Inventar werden Bilder als JPG statt PNG gespeichert und brauchen deutlich weniger Speicher
* FIX: „Als PDF speichern" auf der Anzeigenseite lieferte ein PDF ohne Bilder, Details, Kategorie, Datum und Verkäufer

## 5.9.16
* Verbesserung: Auf der Erstellen-Seite ersetzt die Textvorlagen-Liste das Auswahlfeld unter der Beschreibung – dieselbe Liste mit Titel und Vorschau wie im Postfach, samt „Verwalten" und dem Weg zur ersten Vorlage
* NEU: Der Knopf „Textvorlage einfügen" im Postfach und beim Anschreiben eines Anbieters steht jetzt immer da, auch ohne angelegte Vorlagen. Ohne Vorlagen zeigt die Liste, wofür sie gut ist, und führt mit einem Klick zum Anlegen der ersten Vorlage. Mit Vorlagen steht rechts in der Kopfzeile „Verwalten" und öffnet die Textvorlagen im Dashboard
* FIX: In der Textvorlagen-Liste waren alle Einträge ab dem zweiten leicht nach rechts versetzt
* FIX: Im Fenster „Nachricht schreiben" auf der Anzeigenseite stand der Knopf „Textvorlage einfügen" zwischen Beschriftung und Nachrichtenfeld und drückte das Feld auf einen schmalen Streifen zusammen – er steht jetzt über dem Feld
* FIX: Der Autoresponder stand auf „an" und antwortete trotzdem nicht. Nach einem Update der Erweiterung blieb er stumm, bis das Postfach im Dashboard wieder geöffnet wurde – ohne jede Meldung. Er meldet sich jetzt von selbst zurück
* FIX: Bei Suchaufträgen ging die Überwachung nach einem Update der Erweiterung verloren – die Aufträge standen anschließend auf „nicht überwacht", ohne dass erkennbar war, dass je eine Überwachung lief. Sie wird jetzt gemerkt und selbstständig wiederhergestellt
* FIX: Geplante Anzeigen blieben mitunter liegen und gingen erst Stunden später oder gar nicht online. Der Hintergrundtermin, der den Kalender abarbeitet, ging bei einem Update der Erweiterung oder nach einer gestörten Lizenzprüfung verloren und kam erst zurück, wenn das Dashboard geöffnet wurde. Er stellt sich jetzt bei jedem Start von selbst wieder her, und ein dabei verpasster Termin steht mit Uhrzeit im Monitoring-Log des Kalenders
* FIX: Bei gewerblichen Konten hieß der Dashboard-Eintrag im Menü „Mein Business" fälschlich „Business Portal" – er heißt jetzt überall „Dashboard"
* FIX: Bei Immobilien-Paketen ohne Monatslimit zeigte die Kontingent-Anzeige eine riesige Zahl – die Kachel „Neu diesen Monat" entfällt dort jetzt

## 5.9.15
* FIX: Direkt nach der Installation erschienen beim ersten Öffnen des Dashboards zwei Fenster übereinander – die Einführungstour und „Was ist neu?". Jetzt kommt erst die Tour, die Neuigkeiten folgen beim nächsten Dashboard-Start
* NEU: Nachrichten aufräumen – im Postfach des Dashboards lassen sich mehrere Nachrichten per Häkchen oder gleich ein ganzer Zeitraum in einem Lauf löschen. Enthalten ab Privat 200 und in jeder Business-Lizenz; bis Business 50 gilt ein Monatskontingent von 500 Löschungen, ab Business 200 ohne Limit
* NEU: Textvorlagen jetzt auch im Postfach – der Knopf neben dem Kamerasymbol öffnet die Liste mit Titel und Vorschau, ein Klick setzt den Text in die Antwort
* FIX: Die Textvorlagen beim Anschreiben eines Anbieters sind wieder da – der Knopf steht jetzt über dem Nachrichtenfeld, auch im Fenster „Verkäufer kontaktieren" bei „Sicher bezahlen"
* FIX: Der Eintrag „Dashboard" im Kleinanzeigen-Menü „Meins" ist wieder da – und jetzt auf jeder Seite von kleinanzeigen.de; gewerbliche Konten finden ihn unter „Mein Business"
* FIX: Die Online-Sicherung beschädigte Textvorlagen mit Zeilenumbrüchen, Anführungszeichen oder Backslashes, und das Wiederherstellen des Inventars blieb ohne Wirkung – beides funktioniert jetzt zuverlässig. Produktverknüpfungen, Shopify-Stand und Feed-Einstellungen werden jetzt mitgesichert
* FIX: Die automatische Nachrichtenprüfung hielt bei jeder kurzen Störung mit einer Fehlermeldung an – sie läuft jetzt durch, auch nach dem Ruhezustand des Rechners, und meldet sich nur noch, wenn du bei Kleinanzeigen tatsächlich abgemeldet bist. Mit mehreren offenen Dashboards prüft nur noch eines statt aller gleichzeitig
* FIX: Der Knopf „Nachrichten übersichtlicher verwalten" unter „Meine Nachrichten" war nach dem Umbau des Postfachs verschwunden
* FIX: Ein Klick auf das Aktualisieren-Symbol über der Nachrichtenliste sah oft aus, als passiere nichts: Der Abruf dauert einige Sekunden ohne Rückmeldung, und hat sich nichts geändert, bleibt die Liste zu Recht unverändert stehen. Das Symbol pulsiert jetzt, solange geprüft wird, und danach sagt ein kurzer Hinweis, was dabei herauskam – „Keine neuen Nachrichten" oder die Zahl der aktualisierten
* FIX: Ein zweiter Klick während einer laufenden Prüfung verpuffte wirkungslos. Der Knopf ist jetzt gesperrt, solange sie läuft
* FIX: Ließ sich beim Aktualisieren nichts laden, wurde die gesamte Nachrichtenliste geleert und durch „Noch keine Nachrichten vorhanden" ersetzt – bei einer kurzen Störung sah es also so aus, als wären alle Nachrichten verschwunden. Die Liste bleibt jetzt stehen, und die Zeile darüber sagt, woran es liegt
* Verbesserung: Ist das Postfach wirklich leer, steht dort jetzt schlicht „Noch keine Nachrichten vorhanden" – der angehängte Rat, den Login zu prüfen, stimmte seit der Trennung von leer und nicht geladen nicht mehr

## 5.9.14
* FIX: Die automatische Verlängerung lief in der Praxis fast immer direkt nach dem Browserstart statt im vorgesehenen 12-Stunden-Takt – also zu einem Zeitpunkt, an dem die Anmeldung bei Kleinanzeigen oft noch nicht vorlag. Sie blieb dadurch häufig wirkungslos, ohne dass es auffiel
* NEU: Störungen werden jetzt auch auf Vinted erkannt und dort als Vinted-Störung gemeldet – bisher gab es die Erkennung nur auf Kleinanzeigen, und jede automatisch erkannte Störung zählte als Kleinanzeigen-Störung, egal wo sie auftrat
* NEU: Läuft auf kleinanzeigen-stoerungen.de gerade schon eine Störung, sagt der Hinweis das direkt – „Störung bei Vinted", dazu die Zahl der Meldungen der letzten Stunde. Du siehst sofort, ob es nur bei dir hakt
* Verbesserung: In diesem Fall führt der Knopf auf die Störungsseite („Was ist los?") statt in den Melde-Dialog – dort siehst du Karte, Verlauf und kannst dich benachrichtigen lassen. Melden bleibt möglich, ist aber nicht mehr die Hauptsache: Wenn die Störung ohnehin schon erkannt ist, hilft dir die Antwort mehr als eine weitere Meldung
* NEU: „Nicht mehr fragen" direkt im Hinweis, dazu ein Schalter unter Einstellungen → Erweitert → Störungshinweis
* Verbesserung: Der Hinweis erscheint nur noch, wenn wirklich etwas dran ist – ein einzelner fehlgeschlagener Aufruf genügt nicht mehr – und höchstens einmal pro Marktplatz und Tag statt bei jedem Seitenwechsel. Nach einer Meldung ist eine Woche Ruhe, nach zweimaligem Wegklicken ein Monat
* Verbesserung: Der Hinweis sitzt jetzt unten rechts statt mitten im Bild und ist deutlich kleiner
* FIX: Fehlalarme beseitigt – eine gelöschte Anzeige oder ein alter Link, eine beim Weiterklicken abgebrochene Anfrage und noch ladende Nachrichten galten bisher als Störung
* FIX: Auf Anmeldeseiten war es genau andersherum: Der Hinweis kam, obwohl nichts kaputt war, während echte Probleme auf der Anmeldeseite von Kleinanzeigen unbemerkt blieben
* FIX: „Störung melden" im Vinted-Menü öffnete die Kleinanzeigen-Seite statt der Vinted-Seite – von Vinted aus gemeldete Störungen wurden dadurch als Kleinanzeigen-Störungen gezählt

## 5.9.13
* NEU: Übertragung zu Willhaben legt jetzt einen fertigen Entwurf an – mit Kategorie, Zustand, Übergabe, Ort und Bildern; das Formular öffnet sich zum Prüfen und Veröffentlichen (privat und gewerblich)
* NEU: Einstellungen direkt auf kleinanzeigen.de – im Menü des runden Buttons unter „Einstellungen" und über das Zahnrad in der Leiste auf „Meine Anzeigen" legst du fest, welche Plattformen dir beim Übertragen angeboten werden und was in den Suchergebnissen erscheint; jeder Schalter wirkt sofort
* NEU: Alter der Anzeige und Preisänderung in den Suchergebnissen lassen sich jetzt ausschalten (Einstellungen → Suchergebnisse)
* NEU: Auf „Meine Anzeigen" kannst du eine Anzeige jetzt auch zu eBay übertragen – das Dashboard öffnet sich direkt mit dem eBay-Formular
* Verbesserung: Einstellungen wirken auf kleinanzeigen.de sofort – Suchergebnis-Badges und sichtbare Marktplätze ohne Neuladen der Seite
* Verbesserung: „Sichtbare Marktplätze" gilt jetzt überall gleich – im Dashboard, in den Marktplatz-Sektionen und auf „Meine Anzeigen"
* NEU: Direkt nach dem Kauf auf kleinanzeigen-enhanced.de kannst du deine Lizenz auf der Bestellbestätigung aktivieren – ohne Umweg über das Dashboard
* FIX: Im Anzeigen-Formular saßen Inventar-Auswahl, Emojis, Textvorlagen, Designs und der KI-Button nicht mehr in der Spalte der übrigen Felder – jede Zeile begann an einer anderen Stelle
* FIX: PDF-Anhänge fehlten in inserierten Anzeigen – beim Speichern eines Artikels wird die PDF jetzt mitgesichert und bei jeder Inserierung neu hochgeladen. Das galt bisher nur für einen Teil der Wege; jetzt für alle: „Meine Anzeigen", Anzeigen-Formular, Import, Shop-Anbindungen, KI-Erstellung und Artikel kopieren
* FIX: Auch beim Öffnen eines Artikels im Kleinanzeigen-Formular bleibt die PDF jetzt erhalten – bisher war sie beim Bearbeiten noch zu sehen, verschwand aber nach dem Aufgeben der Anzeige
* Verbesserung: Lässt sich eine PDF nicht übernehmen, sagt Kleinanzeigen-Enhanced das jetzt und nennt den Anhang – bisher ging die Anzeige stillschweigend ohne ihn online
* Verbesserung: In der Mehrfachbearbeitung wird eine PDF nur noch einmal hochgeladen statt für jeden Artikel einzeln – bei vielen Artikeln dauerte das bisher sehr lange
* Verbesserung: Die Mehrfachbearbeitung im Inventar zeigt jetzt den gewohnten Fortschritt an – statt eines kleinen Punktes am Speichern-Knopf siehst du, welcher Schritt gerade läuft und wann er fertig ist
* FIX: Beim Bearbeiten eines Artikels wurde ein PDF-Anhang auch dann als vorhanden angezeigt, wenn die Datei gar nicht mehr verfügbar war – solche Anhänge sind jetzt mit „Datei fehlt" gekennzeichnet
* NEU: „Fehlende PDF-Kopien nachladen" in den Inventar-Einstellungen holt Anhänge zurück, von denen keine lokale Kopie vorliegt – solange die zugehörige Anzeige noch online ist
* Verbesserung: Nach dem Laden aus der Online-Sicherung wird darauf hingewiesen, dass PDF-Anhänge ohne Datei zurückkommen – die Online-Sicherung enthält keine Dateien
* FIX: „Bilder in Originalqualität laden" ließ sich nicht abbrechen – es gibt jetzt einen Abbrechen-Knopf, der auch wirkt
* FIX: In seltenen Fällen fehlte ein PDF-Anhang in der lokalen Sicherung, ohne dass es auffiel
* FIX: Der Web-Login auf kleinanzeigen-enhanced.de rutschte unter das Menü und war nur halb sichtbar
* FIX: Bei der Übertragung zu Willhaben sprang die Beschreibung wieder auf leer zurück – Titel, Preis und Bilder kamen an, der Text nicht
* Verbesserung: Zu Willhaben werden jetzt die ersten 8 Bilder übertragen – mehr nimmt Willhaben pro Anzeige nicht an, bisher gingen die übrigen unbemerkt verloren
* Verbesserung: Schlägt das Speichern ins Inventar, Inserieren, Übertragen oder Sichern fehl, fällt uns das jetzt am selben Tag auf – bisher erfuhren wir davon oft erst über eure Rückmeldungen
* FIX: Die Online-Sicherung meldete einen fehlgeschlagenen Upload als erfolgreich – Fehler werden jetzt erkannt und der Upload wird erneut versucht
* FIX: Schlug das Speichern einer geplanten Anzeige fehl, blieb der Dialog ohne Rückmeldung stehen

## 5.9.12
* Verbesserung: Kleinanzeigen-Seiten laden deutlich schneller – der PDF-Export wird erst geladen, wenn du ihn nutzt
* Verbesserung: Der zusätzliche Bilderupload im Anzeigen-Formular ist entfallen – Kleinanzeigen kann Mehrfachauswahl und Sortieren inzwischen selbst
* Verbesserung: Die Startseite gibt es nur noch in der neuen Ansicht mit deiner Mehrwert-Übersicht; Follower-/Anfragen-Diagramm und der CSV-Export der Nachrichten-Anzahl entfallen damit
* FIX: Bilder in ungewöhnlichen Formaten (z. B. WebP) fehlten in der Sicherung – nicht lesbare Bilder werden jetzt gemeldet
* FIX: Ein einzelnes fehlendes Bild im Archiv brach die gesamte Wiederherstellung ab
* FIX: Abgebrochene Dateiauswahl beim Wiederherstellen blieb ohne Meldung stehen
* FIX: „Ordner-Sicherung importieren" beachtete weder Vorlagenlimit noch „Nur Artikel importieren"
* FIX: Nach „Bilder lokal speichern" blieb das Erstellen einer Sicherung ohne Abschluss stehen
* FIX: Ein beschädigtes Archiv konnte beim Wiederherstellen vorhandene Bilder löschen – es wird jetzt erst vollständig geprüft
* Verbesserung: Der Fortschritt beim Sichern zeigt durchgehend, was gerade passiert
* Verbesserung: Die Zusammenfassung nach dem Wiederherstellen nennt ausgelassene Artikel (Vorlagenlimit) und leere Sicherungen
* FIX: „Suchen & Ersetzen" im Anzeigen-Titel blieb wirkungslos, sobald ein Artikel keinen Anzeigen-Titel hatte
* FIX: Schlug in der Massenbearbeitung ein Schritt fehl, blieb der Speichern-Button im Ladezustand – jetzt gibt es eine Meldung
* Verbesserung: Suchbegriff ohne Treffer wird gemeldet, und es wird dann nichts neu gespeichert
* Verbesserung: „Suchen & Ersetzen" ersetzt alle Vorkommen; auf Wunsch nur die erste Fundstelle
* FIX: Beim Übernehmen von Anzeigen blieb die Kategorie manchmal leer – jetzt gibt es einen Hinweis, wenn die Anmeldung bei Kleinanzeigen fehlt
* Verbesserung: Findet Kleinanzeigen keine passende Kategorie, schlägt die KI eine vor – jetzt auch beim Laden in den Editor und beim Speichern im Inventar

## 5.9.11
* FIX: Im Feedback-Formular passierte beim Absenden einer sehr kurzen Nachricht nichts – jetzt zeigt das Formular beim Tippen, wie viele Zeichen noch fehlen
* Verbesserung: Sendest du beim Feedback den Diagnosebericht mit, enthält er mehr Angaben zu deiner Einrichtung (z. B. verbundene Plattformen und Feed-Zustand) – damit lässt sich dein Anliegen schneller einordnen

## 5.9.10
* FIX: Das Veröffentlichen mehrerer Artikel aus dem Inventar brach mit einer Fehlermeldung ab – behoben
* FIX: Feed-, Shop- und Shopify-Sync blieben bei privaten Kleinanzeigen-Konten stehen, sobald das Kontingent erreicht schien
* Verbesserung: Schlägt das Veröffentlichen fehl, nennt die Meldung jetzt die Ursache
* Verbesserung: Fehlen Pflichtangaben, werden sie klar benannt (statt technischer Feldnamen und Doppelungen) und lassen sich direkt bei Kleinanzeigen ergänzen

## 5.9.9
* NEU: „Als PDF speichern" ist jetzt auch über das Kleinanzeigen-Enhanced-Menü auf jeder Anzeige erreichbar
* FIX: Auf manchen Anzeigenseiten fehlte der Button „Als PDF speichern" – er wird jetzt zuverlässig gesetzt
* FIX: In eBay-Kategorien ohne Zustandsauswahl (z. B. Tickets) ließ sich nichts einstellen – es wurde ein Zustand verlangt, den es dort gar nicht gibt

## 5.9.8
* NEU: Dein Anzeigenkontingent bei Kleinanzeigen ist jetzt auf der Startseite und in der Anzeigenübersicht sichtbar
* NEU: Vor dem Veröffentlichen mehrerer Artikel wird gewarnt, wenn dein Kontingent nicht reicht
* FIX: Bei den neuen gewerblichen Tarifen wurde das Kontingent nicht mehr erkannt – Feed-Sync, Shop-Sync und Bulk-Veröffentlichung prüfen es wieder
* FIX: Feed- und Shop-Sync berücksichtigen bei privaten Konten jetzt das Anzeigenlimit und zeigen den richtigen Kontingent-Stand an
* FIX: In manchen eBay-Kategorien (z. B. Tickets) fehlte das Pflichtfeld „Zustand" – eBay lehnte das Einstellen dann mit einer Fehlermeldung ab
* FIX: Beim Wechsel der eBay-Kategorie bleiben keine Felder der zuvor gewählten Kategorie mehr stehen

## 5.9.7
* Verbesserung: Das Dashboard startet deutlich schneller – besonders beim ersten Öffnen am Tag
* Verbesserung: Dauert der Start doch einmal länger, zeigt der Ladebildschirm jetzt an, was gerade passiert
* FIX: Eine langsame oder gestörte Internetverbindung meldet dich nicht mehr von deiner Lizenz ab – Kleinanzeigen-Enhanced arbeitet dann mit dem zuletzt bekannten Stand weiter
* NEU: Der eBay-Bereich lässt sich nach Status filtern – wahlweise nur aktive, nur verkaufte oder nur nicht verkaufte Anzeigen; die Auswahl bleibt bis zum nächsten Öffnen erhalten
* NEU: Ein zusätzlicher Filter zeigt nur Anzeigen einer bestimmten eBay-Kategorie an; die Kategorie steht außerdem als eigene Spalte in der Liste
* NEU: Der eBay-Bereich zeigt die Artikelnummer (SKU) und die eBay-Artikelnummer als eigene Spalten – beide sortierbar und über die Suche auffindbar
* Verbesserung: Suche, Filter und Spaltenauswahl im eBay-Bereich sind jetzt genauso aufgebaut wie in den Shop-Bereichen

## 5.9.6
* FIX: Das Dashboard erkennt jetzt sofort, wenn du dich bei Kleinanzeigen ab- oder wieder anmeldest – bisher blieb die Anzeige bis zum Neustart des Browsers auf dem alten Stand
* FIX: Ist Kleinanzeigen vorübergehend nicht erreichbar, wird das als Verbindungsproblem angezeigt, statt fälschlich zum Einloggen aufzufordern
* FIX: Die Sortierung nach Preis im Willhaben-Bereich und in der Merkliste berücksichtigt jetzt den tatsächlichen Betrag
* FIX: Der Export aus Anzeigen und Inventar erzeugt keine leeren Dateien mehr
* FIX: Der eBay-Bereich zeigt deine Angebote jetzt auch bei sehr großen eBay-Konten – bisher blieb die Liste dort leer
* FIX: Verkaufte eBay-Anzeigen erscheinen jetzt in der Übersicht

## 5.9.5
* NEU: Der Feed-Import kann bei neu erstellten Anzeigen die Kleinanzeigen-Häkchen „Telefonnummer anzeigen" und „Adresse veröffentlichen" automatisch setzen – einstellbar in den Feed-Einstellungen unter „Übertragung" (standardmäßig ausgeschaltet)
* FIX: Die Häkchen „Telefonnummer anzeigen" und „Adresse veröffentlichen" bleiben beim Aktualisieren bestehender Anzeigen (z. B. beim Feed-Abgleich) jetzt erhalten

## 5.9.4
* NEU: Der eBay-Bereich zeigt jetzt, welches eBay-Konto verbunden ist – mit direktem Link zum eBay-Profil.
* FIX: Der Willhaben-Bereich zeigt jetzt zuverlässig alle Anzeigen statt nur der ersten 50

## 5.9.3
* FIX: Private Anzeigen scheitern nicht mehr mit „Pflichtfelder fehlen: Telefonnummer" – Kleinanzeigen hat das Telefonfeld für private Anzeigen entfernt; eine hinterlegte Telefonnummer (gewerbliche Konten) wird weiterhin übernommen
* FIX: Die Sicherung als ZIP-Datei enthält jetzt zuverlässig alle Artikel und Bilder; die Erfolgsmeldung zeigt zur Kontrolle die Anzahl der gesicherten Artikel und Bilder an

## 5.9.2
* NEU: „Quelle fehlt"-Einträge im Feed-Import lassen sich jetzt direkt in der Übersicht entfernen – einzeln oder als Auswahl
* Verbesserung: Feed-Einträge, deren Anzeige bei Kleinanzeigen bereits gelöscht wurde, werden beim Abgleich automatisch aufgeräumt

## 5.9.1
* NEU: Beim Inserieren zu Kleinanzeigen fragt das Dashboard einmalig nach einer Standard-PLZ, falls noch keine hinterlegt ist – statt dass Anzeigen an der fehlenden Pflichtangabe scheitern
* NEU: Massenübertragungen halten automatisch an, wenn mehrere Anzeigen in Folge am selben Fehler scheitern, und zeigen die Ursache direkt an
* FIX: Der im Profil hinterlegte Ort geht beim Speichern der Einstellungen nicht mehr verloren

## 5.9
* NEU: Die komplett überarbeitete Home zeigt auf einen Blick, wie Kleinanzeigen-Enhanced dir Arbeit und Zeit spart – unter anderem durch Verlängerungen, Inserierungen, Übertragungen und Synchronisierungen
* NEU: Deine persönlichen Werte werden lokal erfasst und können für verschiedene Zeiträume angesehen werden; die bisherige Home bleibt jederzeit auswählbar
* NEU: Inventar-Belegung, KI-Credits, Follower und neue Anfragen sind jetzt direkt auf der Home sichtbar
* Verbesserung: Übertragungen zu Vinted übernehmen Preise zuverlässiger, passen lange Texte automatisch an und unterstützen die Kategorieauswahl
* Verbesserung: Das Inventar warnt rechtzeitig vor einem vollen Speicher; vorhandene Artikel bleiben auch am Limit sichtbar und können weiterhin verwaltet werden
* FIX: eBay-Anzeigen werden nach dem erneuten Laden im Dashboard wieder korrekt dargestellt
* FIX: Der PDF-Export von Nachrichtenverläufen zeigt den Anzeigentitel jetzt auch bei bereits gelöschten Anzeigen
* NEU: Anzeigen und Inventar zeigen in einer neuen Spalte, ob „Direkt kaufen" aktiviert ist (bei gewerblichen Konten standardmäßig ausgeblendet, über die Spaltenauswahl einblendbar)
* NEU: „Direkt kaufen" kann jetzt direkt beim Bearbeiten eines Artikels im Inventar aktiviert oder deaktiviert werden
* NEU: „Direkt kaufen" kann in der Mehrfachbearbeitung von Anzeigen und Inventar für viele Einträge gleichzeitig aktiviert oder deaktiviert werden
* FIX: „Direkt kaufen" bleibt jetzt erhalten, wenn eine bestehende Anzeige im Inventar gespeichert und später aus dem Inventar veröffentlicht wird

## 5.8.58
* Verbesserungen und Fehlerbehebungen

## 5.8.57
* FIX: Bilder im PDF-Export von Nachrichtenverläufen werden nicht mehr über Seitenumbrüche hinweg abgeschnitten
* Verbesserung: Mehrere Anzeigen aktivieren oder pausieren zeigt jetzt einen Live-Fortschritt

## 5.8.56
* FIX: Mehrfachbearbeitung lässt „Versand möglich" bei Business-Anzeigen unverändert, wenn nur Preis oder andere Angaben angepasst werden

## 5.8.55
* FIX: Ungesendete Nachrichtentexte bleiben beim Aktualisieren der Nachrichtenansicht erhalten
* Verbesserung: Die Nachrichtenansicht aktualisiert ruhiger und flackert weniger

## 5.8.54
* NEU: Auswahl in Anzeigen und Inventar kann optional beim Suchen und Filtern erhalten bleiben
* FIX: Shopware-Einstellungen bleiben erreichbar, auch wenn die Verbindung wegen falscher URL oder Zugangsdaten nicht hergestellt werden kann
* Verbesserung: Shopware zeigt bei falscher Shop-URL verständlichere Hinweise

## 5.8.53
* Verbesserung: Die Veröffentlichung und Bearbeitung von Anzeigen wurde im Hintergrund vereinheitlicht
* Verbesserung: Probleme bei automatischen Abläufen lassen sich künftig gezielter erkennen und beheben
* Verbesserung: Verständliche Fehlermeldung, wenn die Versanddaten einer Anzeige nicht gelesen werden können
* Verbesserung: Schlägt der automatische Feed-/Shop-Abgleich einer Anzeige wiederholt fehl, wird er für diese Anzeige pausiert und im Feed-Dashboard angezeigt – statt unbemerkt weiter fehlzuschlagen

## 5.8.52
* NEU: Der App-Menüpunkt im Dashboard zeigt jetzt, dass du dein Inventar einfach zu clasify übertragen kannst
* Verbesserung: Die Inventar-Übertragung zu clasify kann direkt aus dem App-Hinweis gestartet werden
* Verbesserung: Wenn kein Inventar vorhanden ist, öffnet der App-Menüpunkt direkt die clasify App
* Verbesserung: Die automatische Anzeigenverlängerung ist nur noch mit aktiver Lizenz verfügbar

## 5.8.51
* NEU: Das Dashboard weist auf verlängerbare Kleinanzeigen-Anzeigen hin und kann diese direkt prüfen bzw. verlängern
* Verbesserung: Anzeigen werden bei privaten Kleinanzeigen-Accounts standardmäßig im Hintergrund auf Verlängerung geprüft und können in den Einstellungen deaktiviert werden
* FIX: Tabellenköpfe bleiben beim Scrollen wieder korrekt ausgerichtet und werden nicht mehr abgeschnitten
* FIX: Bearbeitete Inventar-Artikel behalten ihr ursprüngliches Erstelldatum und springen dadurch nicht mehr als neue Artikel nach oben

## 5.8.50
* Verbesserung: Hinweise zu clasify Business und dem Shopify Auto-Sync wurden aktualisiert und verständlicher formuliert

## 5.8.49
* FIX: Willhaben-Verbindung – Anzeigen und Übertragungen laden wieder zuverlässig
* Verbesserung: Feed-Import Optimierungen

## 5.8.48
* NEU: eBay – gewerbliche Verkäufer können Rahmenbedingungen für Zahlung, Versand und Rücknahme beim Einstellen verwenden
* FIX: Google Tabellen im manuellen Import sind im Dunkelmodus wieder ohne Hover lesbar

## 5.8.47
* Verbesserung: PDF-Export zeigt Nachrichtenbilder größer an
* Verbesserung: Shopify Auto-Sync wird zuverlässiger fortgesetzt und zeigt unterbrochene oder übersprungene Läufe im Status an
* Verbesserung: Feed Auto-Sync startet und überwacht Hintergrundläufe zuverlässiger
* FIX: Shopify Auto-Sync erkennt unterbrochene Produktlade-Läufe früher und blockiert den nächsten Sync nicht mehr

## 5.8.46
* FIX: Sicherungen übernehmen Shopify-Verknüpfungen zu Kleinanzeigen-Anzeigen wieder zuverlässig

## 5.8.45
* FIX: Vorhandene Anzeigen mit Sonderzeichen im Titel werden beim automatischen Pausieren zuverlässiger erkannt

## 5.8.44
* Verbesserung: Feed-Import – wiederholt fehlschlagende Produkte werden sichtbar blockiert und können gezielt reaktiviert werden

## 5.8.43
* Verbesserung: Dashboard-Navigation aufgeräumt – Lizenz, KI, App und Profil werden kompakter und einheitlicher dargestellt

## 5.8.42
* FIX: Feed-Import – langer Abgleich nun zuverlässiger
* Verbesserung: Feed-Import – Google-Sheets und Drive-Bilder können nun zuverlässiger genutzt werden
* Hinweis: Der alte CSV-Import ist veraltet – für neue Produktimporte und regelmäßige Aktualisierungen bitte den Feed-Import nutzen

## 5.8.41
* FIX: Vinted-Dashboard – „Alle auswählen" in der Anzeigen-Tabelle markiert jetzt auch die einzelnen Checkboxen korrekt
* Verbesserung: Vinted-Dashboard – Systemnachrichten werden lesbarer dargestellt und nicht beantwortbare Unterhaltungen sperren das Antwortfeld
* Verbesserung: Feed-Import – Google-Sheet- und URL-Links werden robuster verarbeitet

## 5.8.40
* Verbesserung: Feed-Import – Abgleich mit Live-Fortschritt, Abbrechen-Button und schnellerer Verarbeitung
* FIX: Feed-Import – geänderte oder auffällige Feed-Dateien können geprüft und bestätigt werden
* FIX: Versanddaten und Impressum werden beim Feed-Abgleich zuverlässiger übernommen

## 5.8.39
* NEU: Vinted – Preistyp und Versand für Kleinanzeigen-Übertragungen einstellbar
* FIX: Versand und „Direkt kaufen“ werden beim Laden in den Kleinanzeigen-Editor wieder korrekt übernommen

## 5.8.38
* NEU: Feed-Import (Beta) – deutlich erweitert
  - XLSX-Dateien und XLSX-URL-Feeds werden unterstützt (auch mit Banner-/Titelzeile vor den Headern)
  - Neue Spalte „Status" (aktiv/inaktiv) – inaktive Produkte werden beim Sync pausiert oder gelöscht (wählbar)
  - Preistyp pro Zeile mappbar (Festpreis, VB, Zu verschenken) – erkennt deutsche und englische Schreibweisen wie VHB oder gratis
  - Versandmethoden über den Picker wählbar
  - Versand-Änderungen werden auf bestehende Anzeigen übernommen (neuer Toggle „Versand synchronisieren")
  - Netto-zu-Brutto-Umrechnung mit konfigurierbarem MwSt.-Satz
  - Optionale Rundung auf ganze Euro
  - Stellenanzeigen-Support: PLZ pro Anzeige und externer Bewerbungslink (Partner-Link) – Stellenanzeigen werden ohne Preis inseriert
  - Neuer „Alle abgleichen"-Button mit Vorschau-Dialog
  - Neuer „Im Editor laden"-Button: Produkte direkt im Kleinanzeigen-Editor öffnen und anpassen

## 5.8.37
* FIX: Anpassung an die neue Kleinanzeigen-Suchergebnisliste
  - Datum-Badge (Alter der Anzeige) und Bookmark-Stern werden in der Listenansicht wieder angezeigt

## 5.8.36
* Verbesserung: Auswahlzähler in Tabellen mit Mehrfachauswahl ergänzt
  - Anzeigen, Inventar, Integrationen, Marktplätze, Shops, Feed-Import und Kalender zeigen nun die Anzahl der aktuell ausgewählten Einträge an

## 5.8.35
* NEU: Gespeicherte Anzeigen können nun auch direkt über die Anzeigenübersicht geöffnet werden
* NEU: Schnellbearbeitung unterstützt jetzt Versandmethoden und „Sicher bezahlen"
* NEU: Mehrfachbearbeitung unterstützt jetzt Versandmethoden inklusive „Nur Abholung"

## 5.8.34
* FIX: Shopify-Sync – gelöschte/verwaiste Produkte werden zuverlässiger bereinigt, freie Anzeigen-Slots direkt genutzt und unnötige Reaktivierungen aktiver Anzeigen verhindert
* FIX: „Meine Anzeigen" und Business Portal – Speichern- und Übertragen-Buttons werden in der neuen Kleinanzeigen-Kartenliste wieder angezeigt
* Verbesserung: Speichern-Button zeigt direkt an, ob eine Anzeige bereits im Inventar gespeichert ist

## 5.8.33
* Verbesserung: Dashboard-Merkliste zeigt gespeicherte Anzeigen-Notizen direkt in der Tabellenübersicht an
* Verbesserung: Feed-Import – bestehende Anzeigen werden beim Abgleich intelligenter über Produkt-ID, SKU, Titel und Beschreibung zugeordnet
* FIX: eBay – Startpreis-Feld wird im Auktionsmodus wieder angezeigt

## 5.8.32
* FIX: Shopify – Beschreibung aus Metafield wird beim Dashboard-Vollsync und Auto-Sync zuverlässig übernommen
* FIX: Shopify – Preisänderungen werden beim Dashboard-Vollsync und Auto-Sync wieder zuverlässig übernommen
* FIX: Shopify – Versandänderungen (z.B. Nur Abholung ↔ individueller Versand) werden beim Abgleich bestehender Anzeigen korrekt übernommen und danach nicht erneut als Änderung erkannt

## 5.8.31
* FIX: Versand- und Direkt-kaufen-Einstellungen werden beim Inserieren aus dem Inventar robuster übernommen

## 5.8.30
* Verbesserung: PDF-Dokumente werden jetzt lokal gespeichert und überstehen abgelaufene URLs beim erneuten Inserieren
* FIX: Shopify-Beschreibungen mit eingebetteten Styles (z.B. für technische Daten-Tabellen) werden jetzt korrekt übertragen

## 5.8.29
* Verbesserung: Kleinanzeigen PRO Business Portal unterstützt
  - Floating-Button wird im Business Portal rechts unten statt links angezeigt
  - Neuer Menüeintrag „Kleinanzeigen-Enhanced" in der linken Navigation
* NEU: „Speichern"-Button in „Meine Anzeigen" jetzt auch im Business Portal
* Verbesserung: eBay-Übertragung optimiert
* Verbesserung: eBay – Kategorie-Auswahl überarbeitet
  - Vorschläge und Suche in einem Feld kombiniert statt zwei getrennter Felder
  - Kategorien direkt im Dropdown filtern oder per „Bei eBay suchen" neue laden
* FIX: Kleinanzeigen-Designs im Formular wieder verfügbar
  - Wieder auf „Anzeige aufgeben" und „Anzeige bearbeiten" sichtbar
* FIX: Kostenpflichtige Anzeigen werden jetzt erkannt – Nutzer wird informiert, den Artikel manuell auf Kleinanzeigen.de aufzugeben

## 5.8.28
* NEU: Feed-Import – Preistyp wählbar (Festpreis, VB, Zu verschenken)
  - Neue Option im Übertragung-Tab der Feed-Einstellungen
  - Ermöglicht Versand ohne festen Preis bei VB – ideal für variable Lieferkosten
* FIX: Versandmethoden (z.B. Individueller Versand) werden jetzt korrekt übernommen, wenn ein Artikel extern bei Kleinanzeigen geöffnet wird

## 5.8.27
* FIX: Anpassung an die neue Kleinanzeigen-Plattform
  - Anzeigen inserieren, bearbeiten & speichern funktioniert wieder zuverlässig
* Emojis in der Beschreibung werden vom neuen Kleinanzeigen-Layout nicht mehr unterstützt – nur noch im Titel möglich

## 5.8.26
* NEU: Feed-Import (Beta) – ersetzt den bisherigen Import-Assistenten
  - Unterstützt URL-Feeds und lokale Dateien (CSV, JSON, XML)
  - Automatische Erkennung von Feldern (ID, Titel, Preis, Beschreibung, Bilder)
  - Produkte direkt als Kleinanzeigen mit KI inserieren (Einzel oder Bulk)
  - Bestehende Anzeigen mit Feed-Produkten abgleichen
  - Statusanzeige: Neu, Synchron, Geändert, Quelle fehlt
  - Feed-Einstellungen mit erweiterten Optionen (Feldzuordnung, Sync-Verhalten)
* NEU: Shopify – PLZ-Abgleich für bestehende Anzeigen
  - Neue Option „PLZ synchronisieren" in den Shopify-Synchronisationseinstellungen
  - Gleicht die PLZ aus einem Shopify-Metafield mit der bestehenden Anzeige ab
  - Erfordert ein konfiguriertes PLZ-Metafield unter Übertragung → Versand & Standort
* NEU: Shopify – Bilder-Synchronisation für verknüpfte Anzeigen
  - Neue Option „Bilder synchronisieren" in den Shopify-Synchronisationseinstellungen
  - Erkennt hinzugefügte, entfernte, ausgetauschte und umgeordnete Bilder
* Verbesserung: PDF-Export – Verkäuferdaten bei gewerblichen Anbietern
  - Firmenname, Kontaktperson, Telefon, Adresse und Website werden jetzt korrekt im PDF angezeigt
* FIX: eBay – Bilder-Upload schlug fehl, wenn eBay eine Warnung bei Bildern unter 1000px zurückgab
* NEU: eBay – Separater nationaler und internationaler Versand mit eigenen Kosten

## 5.8.25
* Verbesserung: KI füllt jetzt auch optionale Attribute (z.B. Farbe, Material, Marke, Größe)
  - Höhere Datenqualität bei Kleinanzeigen durch vollständigere Anzeigen
* Verbesserung: Shopify – Geplante Veröffentlichungen werden berücksichtigt
  - Produkte mit geplanter Veröffentlichung (z.B. Samstag 18 Uhr) werden erst zum geplanten Zeitpunkt synchronisiert
  - Verhindert vorzeitiges Erscheinen von Anzeigen auf Kleinanzeigen

## 5.8.24
* NEU: Vinted-Dashboard – Mehrfachbearbeitung für Preise
  - Preise von mehreren Vinted-Anzeigen gleichzeitig ändern
  - Unterstützt absolute Werte, Beträge (z.B. -5, +10) und Prozent (z.B. -10%, +20%)
  - Vorschau aller Preisänderungen vor der Anwendung
  - Fortschrittsanzeige mit Abbruchmöglichkeit
  - Verfügbar ab einem Abo (Privat oder Business)
  - Befindet sich im Beta-Stadium!
* NEU: Shopify – Versandoption „Nur Abholung"
  - Neue Option in den Versandmethoden: Kein Versand – der Käufer holt die Ware vor Ort ab
* NEU: Shopify – Konfigurierbare Attribut-Metafields
  - Eigene Shopify-Metafields (z.B. Farbe, Material) können als Attribute für Kleinanzeigen konfiguriert werden
  - Neue Einstellung „Attribute (Metafields)" im Übertragung-Tab der Shopify-Einstellungen
  - Attribut-Name, Metafield-Key (namespace.key) und Ebene (Produkt/Variante) frei wählbar
  - Werte werden automatisch gegen die verfügbaren Kleinanzeigen-Optionen gematcht
* NEU: Shopify – Kategorie aus Metafield
  - Neues Feld „Kategorie aus Metafield" in den Shopify-Einstellungen
  - Eigenes Metafield (z.B. `custom.product_type`) als Quelle für die Kleinanzeigen-Kategorie-Zuordnung
* Bugfix: Shopify – Verknüpfungen bleiben nicht mehr bestehen, wenn alle Anzeigen auf Kleinanzeigen gelöscht wurden
* NEU: Versandkosten in der Mehrfachbearbeitung für Anzeigen und Inventar
  - Individuellen Versandpreis (in Euro) für mehrere Anzeigen/Artikel gleichzeitig setzen
  - Überschreibt vorhandene Versandeinstellungen und setzt "Individueller Versand"
  - Versand wird automatisch aktiviert

## 5.8.23
* NEU: Cross-Platform-Übertragung direkt aus den Marktplatz-Sektionen
  - Anzeigen von eBay, Vinted und Willhaben können jetzt mit einem Klick zu anderen Plattformen übertragen werden
  - Plattform-Buttons (Facebook, Vinted, Willhaben, Markt.de, Quoka, Flinkanzeigen, eBay) direkt in der Tabelle
  - Vollständige Datenübernahme: Titel, Beschreibung, Preis, Bilder
* NEU: Shopify – Manuelle Verknüpfung mit bestehenden Anzeigen
  - Shopify-Produkte können manuell einer bestehenden Kleinanzeigen-Anzeige zugeordnet werden
  - Durchsuchbares Dropdown mit Titel, Preis und Anzeigen-ID
  - Verhindert Duplikate beim Sync, wenn Produkte bereits unter anderem Titel inseriert sind
  - Verknüpfung kann jederzeit wieder gelöst werden
  - Manuell verknüpfte Produkte werden beim nächsten Sync automatisch abgeglichen
* Bugfix: Vinted-Dashboard – Mehrfaches Öffnen von Tabs bei Button-Klicks behoben
* Verbesserung: Die Community öffnet sich jetzt in einem eigenen Browser-Tab statt im Dashboard direkt
* NEU: Zustand-Option in der Mehrfachbearbeitung für Anzeigen und Inventar
  - Zustand (Neu, Sehr Gut, Gut, In Ordnung) für mehrere Anzeigen/Artikel gleichzeitig ändern
  - Wird nur bei Anzeigen/Artikeln geändert, die ein Zustand-Feld besitzen
* NEU: Versand-Option in der Mehrfachbearbeitung für Inventar
  - Versand-Status (Ja/Nein) kann jetzt auch für mehrere Artikel im Inventar gleichzeitig geändert werden

## 5.8.22
* NEU: Self-Healing bei fehlenden Pflichtfeldern
  - Kleinanzeigen fügt gelegentlich neue Pflichtfelder zu Kategorien hinzu – gespeicherte Artikel haben diese nicht
  - Verbesserte Fehlermeldungen: Betroffene Feldnamen werden jetzt konkret angezeigt
* NEU: Shopify – Beschreibung aus eigenem Metafield
  - Neue Einstellung „Beschreibung aus Metafield" in den Shopify-Einstellungen (Tab Übertragung)
  - Eigenes Metafield im Format `namespace.key` (z.B. `custom.kleinanzeigen_description`) als Beschreibungsquelle
  - Überschreibt die Standard-Produktbeschreibung, wenn ein Wert vorhanden ist
  - Automatischer Fallback auf die normale Beschreibung, wenn das Metafield leer ist
  - Funktioniert bei allen Übertragungswegen: KI-Inserierung, Editor-Transfer, Abgleich, Auto-Sync und Inventar-Speicherung
  - Unterstützt mehrzeiligen Text und Rich Text (HTML wird automatisch bereinigt)

## 5.8.21
* NEU: Willhaben-Anzeigen zu Kleinanzeigen übertragen
  - Willhaben-Anzeigen mit KI direkt auf Kleinanzeigen inserieren
  - Willhaben-Anzeigen im Kleinanzeigen-Editor laden
  - Vollständige Datenübernahme: Titel, Beschreibung, Preis, Bilder und Attribute
  - Funktioniert wie bei eBay und Vinted – ab einem Abo verfügbar
* NEU: Shopify Produktfilter (Whitelist) für Sync
  - Filterquelle wählbar: Kategorie (Produkttyp), Tags oder Metafield (`namespace.key`)
  - Komma-getrennte erlaubte Werte, Vergleich case-insensitive
  - Gilt für manuellen Vollsync und Auto-Sync
* Verbesserung: Produktfilter für Shopify-Tabelle
  - Optional "Auch in Produkttabelle anwenden"

## 5.8.20
* Bugfix: Shopify Sync – Alle Produkte werden jetzt vollständig abgeglichen
  - Behebt ein Problem, bei dem nur Produkte bis Buchstabe „B" synchronisiert wurden
  - Paginierung bei Massenabgleich und Auto-Sync korrigiert
* Bugfix: Shopify Sync – Titel mit Emojis werden nicht mehr endlos neu abgeglichen

## 5.8.19
* NEU: Onboarding-Tour
  - Beim ersten Öffnen des Dashboards startet automatisch ein kurzes Tutorial
  - Erklärt die wichtigsten Funktionen in wenigen Schritten
  - Neuer „Erste Schritte"-Button auf der Startseite mit interaktiver Checkliste
* Verbesserung: „Hilfe & Support" komplett überarbeitet
  - Neuer Bereich „Konto & Abo selbst verwalten" mit Direktlinks: Rechnungen, Upgrade/Wechsel, Abo kündigen, E-Mail ändern, Passwort zurücksetzen, Nutzerkonto öffnen
  - FAQ deutlich erweitert

## 5.8.18
* Bugfix: Shopify Sync – Zuverlässigerer Abgleich bestehender Anzeigen
* Bugfix: Shopify Sync – Lagerbestand wird jetzt korrekt erkannt

## 5.8.17
* Bugfix: Anzeigen-Export (CSV/Excel) funktioniert jetzt für alle Abo-Nutzer

## 5.8.16
* NEU: Shopify – Unterstützung für deutsche Übersetzungen
  - Neue Einstellung „Deutsche Übersetzung verwenden" in den Shopify-Einstellungen
  - Nutzt Shopify's offizielle Translation API für Titel und Beschreibung
  - Ideal für Shops mit englischer Standardsprache, die deutsche Übersetzungen hinterlegt haben
  - Funktioniert bei manueller Übertragung und automatischem Shopify Auto-Sync
  - Fallback auf Standard-Werte, wenn keine deutsche Übersetzung vorhanden ist

## 5.8.15
* Verbesserung: eBay – Kategorie-Dropdown zeigt jetzt den vollen Pfad
  - Statt nur dem Kategorienamen (z.B. „Sneaker") wird der gesamte Pfad angezeigt (z.B. „Herrenmode › Sneaker")
  - Mehrdeutige Kategorien sind nun klar unterscheidbar
* Verbesserung: eBay – Freitexteingabe bei Artikelmerkmalen mit Vorschlägen
  - Felder, bei denen eBay Freitext erlaubt, zeigen jetzt ein Eingabefeld mit Vorschlagsliste
  - Eigene Werte können eingetragen werden, statt nur aus vorgegebenen Optionen zu wählen
* Bugfix: KI-Anzeigenerstellung funktioniert jetzt auch bei Kategorien ohne Attribute
  - Betrifft z.B. Kategorien wie „Nutztiere", die keine spezifischen Pflichtfelder haben

## 5.8.14
* Verbesserung: Zuverlässigere Erkennung von Kleinanzeigen-Pro/Immobilien-Accounts
  - Titel-Limit (200 Zeichen) wird jetzt auch bei geänderten Paketnamen korrekt erkannt

## 5.8.13
* Verbesserung: Shopify Auto-Sync optimiert
  - Neueste Produkte werden zuerst synchronisiert (nach Änderungsdatum)

## 5.8.12
* NEU: Automatischer Shopify Auto-Sync im Hintergrund (ab Business 400)
  - Periodische Synchronisation (6h, 12h, 24h Intervalle)
  - Neue Shop-Produkte werden automatisch auf Kleinanzeigen inseriert
  - Bestehende Anzeigen werden bei Änderungen abgeglichen (Preis, Titel, Beschreibung)
  - Lagerbestandsaktionen: Anzeigen pausieren/reaktivieren bei Lagerbestands-Änderungen
  - Sync-Status pro Produkt in der Dashboard-Tabelle sichtbar
  - Browser-Notification nach jedem Sync-Durchlauf
  - Dein PC und Browser müssen zur Sync-Zeit aktiv sein
* NEU: Shopify-Produkte nach Erstellungsdatum sortierbar
  - Neue Spalte "Erstellt am" in der Produkttabelle
  - Ermöglicht schnelles Finden und Übertragen neuer Artikel
* NEU: Standort-Auswahl in den Profil-Einstellungen
  - Bei PLZ mit mehreren Orten kann jetzt der spezifische Standort gewählt werden
  - Gewählter Standort wird bei Anzeigen-Inserierung verwendet

## 5.8.11
* NEU: Vollständiger Shopify-Sync (Beta)
  - Neue Produkte automatisch mit KI auf Kleinanzeigen inserieren
  - Gelöschte Produkte erkennen: Anzeige pausieren, löschen oder nur Link entfernen
  - Produkte per Begriffe im Titel vom Sync ausschließen
  - Preis-, Titel- und Beschreibungs-Abgleich für bestehende Anzeigen
  - Lagerbestandsaktionen: Anzeige pausieren/löschen bei Bestand = 0, reaktivieren bei Bestand > 0
  - Vorschau-Dialog zeigt geplante Aktionen vor der Ausführung
  - Anzeige des letzten Sync-Zeitpunkts

## 5.8.10
* NEU: Schreibstil-Auswahl für KI-Anzeigenerstellung
  - Wählbare Stile: Sachlich, Freundlich, Professionell
  - Fügt passende Anweisung ins KI-Instruktionsfeld ein
* NEU: "Kleinanzeigen-Enhanced unterstützen" Option
  - Fügt "Erstellt mit Kleinanzeigen-Enhanced ✨" am Ende der Beschreibung hinzu
* Verbesserung: Automatische Titel-Kürzung beim Inserieren
  - Titel werden automatisch auf das erlaubte Limit gekürzt (65 bzw. 200 Zeichen bei Kleinanzeigen Pro)
  - Zeichenzähler mit Warnung im Artikel-bearbeiten Dialog

## 5.8.9
* NEU: Import-Assistent V2 (Beta) - Überarbeiteter Produkt-Import mit Sync-Tracking
  - 1:1 Übertragung von Produkten aus CSV, JSON, XML oder XLSX
  - Sync-Status zeigt an: Synchron, Preis geändert, Neu, Quelle fehlt
  - Konfigurierbare Aktionen bei Löschung aus Quelle (markieren, pausieren, löschen)
* NEU: CSV-Import unterstützt jetzt Gesuche (Kaufgesuche)
  - Neue Spalte "Inseratsart" mit Werten "Angebot" oder "Gesuch"
  - Standard ist "Angebot", wenn Spalte nicht angegeben

## 5.8.8
* Bugfix: Shop-Integrationen zeigen "Verbindung einrichten"-Button bei nicht verbundenen Shops
  - WooCommerce, Shopify und Shopware zeigen jetzt einen direkten Button zum Einrichten der Verbindung
* Verbesserung: Import-Assistent - Erweiterte URL-Unterstützung
  - URLs ohne Dateiendung (z.B. REST-APIs) werden erkannt

## 5.8.7
* NEU: Profil-Einstellungen für einheitliche Kontaktdaten
  - Neuer Tab "Profil" in den Einstellungen
  - Kontaktname, Straße und PLZ zentral hinterlegen
  - Impressum für gewerbliche Accounts konfigurierbar
  - Funktioniert bei allen Übertragungen (eBay, Shops, KI-Inserierung)
* NEU: Versand-Option in der Mehrfachbearbeitung für Anzeigen
  - Versand-Status (Ja/Nein) für mehrere Anzeigen gleichzeitig ändern

## 5.8.6
* NEU: KI-Anzeigenerstellung jetzt für alle Nutzer verfügbar
  - Kostenlose Nutzer können bis zu 20 KI-Inserierungen pro Monat nutzen
  - Anzeige der verbleibenden KI-Nutzungen im PopUp

## 5.8.5
* NEU: Sidebar-Submenüs merken sich ihren Zustand
  - Geöffnete Submenüs (Marktplätze, Shops, Import) bleiben nach Tab-Reload erhalten
* NEU: Warnung bei Google Drive Import aus geteilten Ablagen (Shared Drives)
* NEU: Status-Anzeige für verknüpfte Google Tabelle im Import-Bereich

## 5.8.4
* NEU: Inventar-Picker auf der Anzeige-Erstellen Seite
  - Artikel direkt aus dem Inventar laden beim Erstellen einer neuen Anzeige
  - Schnelle Suche und Vorschau mit Bildern, Titel und Preis
  - Artikel können direkt aus dem Picker gelöscht werden
  - Reload-Button zum Aktualisieren der Artikelliste
* NEU: Flinkanzeigen-Integration
  - Anzeigen und Inventar-Artikel können jetzt zu Flinkanzeigen übertragen werden
  - Einfache Übertragung mit automatischer Formularausfüllung
  - Unterstützt Titel, Preis, Beschreibung, PLZ und Bilder
* NEU: Sichtbare Marktplätze in den Einstellungen konfigurierbar
  - Unter Einstellungen > Plattformen können einzelne Marktplätze ein-/ausgeblendet werden
  - Beeinflusst die Spalte "Anzeige/Artikel übertragen" in Anzeigen und Inventar
  - Alle Marktplätze sind standardmäßig aktiviert

## 5.8.3
* NEU: Shop-Kleinanzeigen Synchronisation (Shopify, WooCommerce, Shopware)
  - Neuer "Alle abgleichen"-Button synchronisiert alle verknüpften Produkte auf einmal
  - Neuer "Verknüpft"-Filter zeigt nur Produkte mit bestehender Kleinanzeigen-Anzeige
  - Synchronisations-Einstellungen: Titel, Beschreibung und Preis abgleichen
  - Lagerbestandsaktionen: Anzeige pausieren, löschen oder reaktivieren basierend auf Verfügbarkeit

## 5.8.2
* NEU: PDF-Export für Anzeigen
  - Anzeigen können direkt als PDF gespeichert werden
  - Enthält alle Anzeigendaten: Titel, Preis, Ort, Beschreibung, Verkäufer-Infos und Bilder
* NEU: Überarbeitete Sidebar mit übersichtlichen Submenüs
  - Marktplätze (eBay, Vinted), Shops und Import in aufklappbaren Untermenüs gruppiert
* NEU: Automatische Kategorie-Erkennung beim Editor-Transfer
  - eBay/Vinted/Shop-Produkte erhalten automatisch eine passende Kleinanzeigen-Kategorie
  - Funktioniert bei Einzelübertragung und Massenübertragung ins Inventar
* NEU: Netto-zu-Brutto Preisumrechnung für Shop-Integrationen
  - Neue Option in den Einstellungen von Shopify, WooCommerce und Shopware
  - Netto-Preise können automatisch mit konfigurierbarem MwSt.-Satz (Standard: 19%) in Brutto umgerechnet werden
  - Einstellung über das Zahnrad-Icon im jeweiligen Shop-Tab erreichbar
* Bugfix: Google Drive Import mit VorlageTitel überträgt jetzt Bilder korrekt

## 5.8.1
* NEU: Erhöhtes Inventar-Limit für kostenlose Nutzer
  - Inventar-Limit von 20 auf 50 Artikel (Vorlagen) erhöht
* NEU: Textvorlagen-Limit für Nutzer der kostenlosen Version
  - Es können bis zu 20 Textvorlagen erstellt werden
  - Mit Lizenz sind Textvorlagen unbegrenzt
  - Bestehende Textvorlagen bleiben erhalten (Bestandsschutz)
* NEU: Shopify-Einstellungen für Übertragung zu Kleinanzeigen
  - Preistyp wählbar: Festpreis, VB oder Zu verschenken
  - Versandoptionen konfigurierbar
  - Einstellungen über das neue Zahnrad-Icon im Shopify-Tab erreichbar
* Bugfix: eBay-Bilder werden jetzt korrekt in den Kleinanzeigen-Editor übertragen
  - Behebt das Problem mit Platzhalter-Bildern bei der Editor-Übertragung

## 5.8.0
* NEU: "Vorlagen" heißen ab sofort "Inventar"
  - Der Menüpunkt "Vorlagen" wurde in "Inventar" umbenannt
  - Die einzelnen Einträge heißen nun "Artikel" statt "Vorlagen"
  - An der Funktionalität ändert sich nichts – alle deine bisherigen Daten bleiben erhalten
* NEU: eBay-Anzeigen lassen sich gesammelt mit KI übertragen und im Inventar speichern
  - Massenübertragung mehrerer eBay-Anzeigen gleichzeitig zu Kleinanzeigen
  - Mehrere eBay-Anzeigen auf einmal im Inventar speichern
* NEU: KI-Anzeigenerstellung speichert automatisch im Inventar
* NEU: Vinted-Anzeigen zu Kleinanzeigen übertragen (Beta)
  - Vinted-Anzeigen mit KI direkt auf Kleinanzeigen inserieren
  - Vinted-Anzeigen im Editor laden oder im Inventar speichern
* NEU: Tabellenansicht für geplante Anzeigen im Kalender
  - Umschaltbar zwischen Kalender- und Tabellenansicht
  - Mehrere geplante Anzeigen gleichzeitig löschen
  - Zeit für mehrere geplante Anzeigen auf einmal ändern
  - Suche und Sortierung in der Tabelle

## 5.7.6
* NEU: Option in den Dashboard-Einstellungen, um die Kleinanzeigen-Designs beim Inserieren auszublenden

## 5.7.5
* Bugfix: Der gesamte Titel wird nun zu Quoka übertragen

## 5.7.4
* Bugfix: Vinted Dashboard lädt alle Anzeigen

## 5.7.3
* Fehlerbehebungen

## 5.7.2
* NEU: Google Sheets Import - Tabellen-Picker
  - Wähle deine Google Tabelle direkt aus einer Liste deiner verfügbaren Sheets
  - Automatische Auswahl des Tabellenblatts
  - Manuelle Eingabe von ID und Blattname weiterhin möglich

## 5.7.1
* NEU: Feedback-Modal im Dashboard für Feature-Wünsche & Bugreports

## 5.7
* NEU: Ordnerverwaltung für Nachrichten (Premium)
  - Nachrichten lassen sich jetzt in frei benennbare Ordner verschieben und daraus entfernen
  - Rechtsklick-Kontextmenü bietet Ordneraktionen, PDF-Export und Löschen direkt an
* NEU: eBay Rückgaberecht für gewerbliche Accounts
  - Gewerbliche eBay-Accounts sehen zusätzliche Pflichtfelder für Rückgaberecht
  - Rückgabefrist (14/30/60 Tage) und Kostenträger (Käufer/Verkäufer) konfigurierbar
  - Einstellungen werden automatisch gespeichert und bei jeder Übertragung vorausgefüllt
* Verbesserung: eBay mit Account-Auswahl
  - Bei mehreren eBay-Accounts wird nun immer die Auswahl angezeigt
  - Verhindert versehentliche Verbindung mit falschem Account
* Verbesserung: eBay Status "Nicht verkauft" statt "Abgelaufen"
* Verbesserung: Einheitliche Versandkonfiguration für KI- & eBay-Übertragungen

## 5.6.36
* NEU: Optionale Online-Sicherung beim Login
  - Die Sicherung enthält z.B. Einstellungen, Textvorlagen, eBay-Vorlagen usw.
* NEU: Manueller Online-Sicherungs-Download in den Einstellungen
  - Neue Funktion unter Einstellungen → Sicherung
  - Online-Sicherung kann jederzeit manuell heruntergeladen werden
* Verbesserung: Preis-Typ kann in Vorlagen-Einzelbearbeitung ausgewählt werden

## 5.6.35
* NEU: Vinted-Button in "Meine Anzeigen" für direktes Übertragen
* Bugfix: Vorlagen-Inserierung begrenzt hochgeladene Bilder auf das zulässige Kontingent (20 bzw. 40 bei Premium)
* Verbesserung: Listenansicht ist nun die Standarddarstellung für Anzeigen und Vorlagen; Kachelansicht erhält die "Anzeige übertragen"-Buttons

## 5.6.34
* Verbesserung: Shopify-Produkte – Erweiterte Tabellenansicht
  - Neue Spalten: Kategorie, Tags und Hersteller werden nun angezeigt
  - Spalten können individuell ein-/ausgeblendet werden
  - Erweiterte Suche durchsucht alle Felder: Titel, SKU, Kategorie, Tags und Hersteller
  - Optimiertes Toolbar-Layout für bessere Übersichtlichkeit

## 5.6.33
* Bugfix: Vinted Anzeigen werden im Vinted-Dashboard wieder geladen

## 5.6.32
* NEU: Suchagenten-Benachrichtigungen History
  - History-Button in Suchaufträge zeigt die letzten 30 Benachrichtigungen
  - Verlauf kann komplett gelöscht werden

## 5.6.31
* Fehlerbehebungen

## 5.6.30
* NEU: eBay-Preisvorschläge mit automatischen Grenzwerten
  - Preisvorschläge können bei Festpreis-Anzeigen aktiviert werden
  - Optional: Automatische Ablehnung unter einem Mindestpreis
  - Optional: Automatische Annahme ab einem definierten Preis

## 5.6.29
* Hinweis: eBay-Dashboard zeigt bei leerem Konto jetzt einen erklärenden Status statt Verbindungsaufforderung
* Verbesserung: eBay-Artikel einstellen – Freitextsuche für individuelle Kategorien

## 5.6.28
* Verbesserung: Shopify-Verbindung lässt sich direkt in den Integrations-Einstellungen trennen
* Verbesserung: Mehrfachbearbeitung von Anzeigen – Suchen & Ersetzen bietet jetzt optional nur erstes Vorkommen je Feld

## 5.6.27
* Verbesserung: Nachrichtenliste zeigt Anzeigenstatus-Indikator
* NEU: Shopware-Produkte lassen sich gesammelt als Vorlagen speichern

## 5.6.26
* NEU: Shopware – Suche per Artikelnummern-Liste

## 5.6.25
* NEU: Wir haben unser neues Logo eingeführt!
* NEU: Shopify – Tabellen in Produktbeschreibungen werden erkannt und in Textzeilen umgewandelt
  - Jede Tabellenzeile wird zu einer Zeile, Spalten werden mit " - " getrennt (z. B. "Jahr - 2005")
  - Gilt ausschließlich für Shopify-Beschreibungen; übriges HTML bleibt unverändert und wird anschließend wie gewohnt bereinigt
  - Verbessert Lesbarkeit der Beschreibung und KI-Verarbeitung

## 5.6.24
* NEU: Lizenz-Aktivierung mit Passwort-Manager Support
  - Optionaler Web-Login Link im Login-Modal verfügbar
  - Unterstützt Passwort-Manager wie 1Password, Bitwarden, LastPass etc.

## 5.6.23
* NEU: CSV-Import unterstützt jetzt direkte Bild-URLs
  - Neben Google Drive und OneDrive können jetzt beliebige Bild-URLs verwendet werden
  - Automatische Erkennung des URL-Typs (direkte URL, Google Drive oder OneDrive)
  - Unterstützt alle gängigen Bildformate (JPG, PNG, GIF, WebP, BMP, SVG)
  - Spalte "Bilder" im CSV: Kommagetrennte URLs (z.B. https://example.com/bild1.jpg,https://drive.google.com/...)
* Bugfix: Shop-Integrationen - Zeilenumbrüche bleiben bei E-Mail-Bereinigung erhalten

## 5.6.22
* Bugfix: Shop-Integrationen - Verbesserte E-Mail-Bereinigung in Produktbeschreibungen
  - Betrifft alle Shop-Integrationen (Shopify, WooCommerce, Shopware, eBay)
  - Löst Problem mit verstümmelten Beschreibungen bei Produktübertragungen
* Bugfix: eBay-Authentifizierung - OAuth-Flow mit direkter Token-Rückgabe stabilisiert

## 5.6.20
* NEU: eBay- und Vinted-Vorlagen in Backup & Restore integriert
  - eBay-Vorlagen werden automatisch in die Hauptsicherung einbezogen
  - Vinted-Vorlagen werden automatisch mitgesichert (nur Bild-URLs)
  - Import-Zusammenfassung zeigt Anzahl der importierten eBay- und Vinted-Vorlagen
* NEU: Vinted Dashboard - Einstellungen-Bereich mit Import/Export
  - Neuer Menüpunkt "Einstellungen" im Vinted Dashboard
  - Separater Import/Export speziell für Vinted-Vorlagen
* Verbesserung: Robustere Bildverarbeitung mit Retry-Logik und Fallback-Mechanismen

## 5.6.18
* NEU: Unterstützung für Partner-Links bei Stellenanzeigen (neues Kleinanzeigen-Feature)
  - Verfügbar für Business-Kunden mit Basic, Power oder Premium Paket
  - Neues Feld "Partner-Link" in Mehrfachbearbeitung für Anzeigen und Vorlagen
  - Automatische Validierung der URL beim Speichern
  - Nur für Job-Kategorien und gewerbliche Anzeigen
* NEU: Geplante Anzeigen werden automatisch bei Backup & Restore mitgesichert
  - Veraltete Einträge (in der Vergangenheit) werden beim Import automatisch aussortiert
* Verbesserung: Detaillierter Import-Dialog mit Zusammenfassung aller importierten Daten
* Verbesserung: Import-Mappings werden jetzt in der Datensicherung gespeichert und wiederhergestellt
* Verbesserung: E-Mail-Adressen werden bei Shop-zu-Kleinanzeigen Übertragungen automatisch entfernt
  - Beschreibungen werden vor der KI-Verarbeitung von E-Mail-Adressen bereinigt
  - Verhindert Richtlinienverstöße bei Kleinanzeigen

## 5.6.17
* Verbesserung: Shop-Integrationen - Fallback für fehlgeschlagene KI-Übertragungen
  - Bei fehlenden Pflichtfeldern wird automatisch der Editor-Button angezeigt
  - Speichert vorbereitete Produktdaten für späteren Editor-Transfer
  - Betrifft Shopify, WooCommerce und Shopware Integrationen
* Bugfix: Shopware-Integration - Bildübertragung bei URLs mit Leerzeichen
  - URLs mit Leerzeichen werden jetzt korrekt encodiert
  - Vorlage speichern funktioniert jetzt auch bei Bildern mit Sonderzeichen im Dateinamen

## 5.6.16
* NEU: PDF-Verwaltung in Mehrfachbearbeitung für Anzeigen und Vorlagen
  - Mehrere PDFs gleichzeitig zu allen ausgewählten Anzeigen/Vorlagen hinzufügen
  - PDFs nach Dateinamen suchen und löschen (Groß-/Kleinschreibung wird ignoriert)
  - Alle PDFs auf einmal aus ausgewählten Anzeigen/Vorlagen entfernen
  - Nur verfügbar für Premium/Immobilien-Pakete
* NEU: PDF-Unterstützung in Schnellbearbeitung für Anzeigen und Vorlagen
  - PDFs können direkt in der Schnellbearbeitung hinzugefügt oder entfernt werden
  - Nur verfügbar für Nutzer mit passendem Kleinanzeigen-Paket (Premium/Immobilien)
* NEU: Kalender-Status in Vorlagenübersicht
  - Symbol zeigt an, ob eine Vorlage im Kalender geplant ist
  - Neue Spalte "Geplant" in der Vorlagentabelle
* NEU: Preisänderungen in Vorlagen-Mehrfachbearbeitung
  - Preise können wie bei Anzeigen prozentual oder absolut angepasst werden
  - Unterstützt Festpreis/VB-Änderungen
* Bugfix: Vinted-Dashboard - Helper Fehler behoben
  - Fehler beim Öffnen von Vorlagen in Vinted korrigiert
* Bugfix: Backup-Fehler behoben
* Verbesserung: Progress-Anzeige beim Laden von PLZ & Beschreibung in Anzeigenübersicht

## 5.6.15
* Verbesserung: Shop-Integrationen - Verbesserte Produktübertragung
  - Validierung von Produktdaten vor KI-Übertragung (prüft Titel und Beschreibung)
  - Detaillierte Fehlermeldungen bei unvollständigen Produktdaten
  - Spezifische Kleinanzeigen-Fehlermeldungen werden jetzt korrekt angezeigt
  - Fehlermeldungen in der Massenübertragung zeigen nun vollständige Details
* Bugfix: Shop-Integrationen - Fehlerhafte Kategorieübertragung behoben
  - Kategorien werden jetzt korrekt an die KI übermittelt
  - Verbesserte Fehlerbehandlung bei fehlenden Kategoriedaten
* Bugfix: Backup-Funktion - Verbesserte Fehlerbehandlung
  - Detailliertere Fehlermeldungen bei Backup-Erstellung
  - Robustere Browser-Kompatibilitätsprüfung
  - Bessere Behandlung von Speicherplatzproblemen

## 5.6.14
* Verbesserung: Shopware-Integration - Erweiterte Funktionen
  - Suche funktioniert jetzt nach Produktname, Artikelnummer, Kategorie und Beschreibung
  - Kategorie-Spalte zur Produkttabelle hinzugefügt
  - Preisfilter hinzugefügt (Von/Bis-Bereich, beide Felder optional)
  - Alle Produktbilder werden nun korrekt übernommen, wenn als Vorlage gespeichert wird 

## 5.6.13
* Verbesserung: Detaillierte Fehlermeldungen bei fehlgeschlagenen Anzeigen-Inserierungen
  - Spezifische Fehlerhinweise von Kleinanzeigen werden jetzt klar angezeigt
  - Statt generischer "incomplete"-Meldung werden konkrete Probleme benannt (z.B. "Bitte gib einen Titel ein")
  - Betrifft alle Bereiche: Vorlagen, eBay-Integration, Shop-Integrationen, Kalender, Import-Assistent und KI-Anzeigenerstellung
* Bugfix: Shop-Integrationen - Fehler beim Editor-Transfer behoben
* Verbesserung: Ladeanimation in Shop-Integrationen optimiert

## 5.6.12
* NEU: Shopware 6 Integration (Beta)
  - Produkte aus Shopware-Shop direkt als Anzeigen oder Vorlagen importieren
  - KI-gestützte Produktübertragung mit automatischer Kategorieerkennung
  - Massenübertragung mehrerer Produkte gleichzeitig
  - Suchfunktion zum schnellen Finden von Produkten
* NEU: Shop-Produkte als Vorlagen speichern
  - eBay, Shopware, WooCommerce und Shopify Produkte können direkt als Vorlagen gespeichert werden

## 5.6.11
* NEU: Versandoptionen-Auswahl für KI-gestützte Anzeigenerstellung
  - Separates Modal zur Auswahl von Versandmethoden
  - Kompakte Vorschau der gewählten Versandoptionen im Hauptformular
* NEU: "Direkt kaufen"-Option für KI-Anzeige
  - Aktiviert Kleinanzeigen-Bezahlmethode ohne Preisverhandlungen
* Bugfix: Versandoptionen werden jetzt korrekt übernommen (KI-Anzeigen & Vorlagen)

## 5.6.10
* NEU: eBay Auktions-Support bei der Übertragung von Kleinanzeigen zu eBay
  - Wahl zwischen Festpreis, Auktion oder Auktion mit Sofort-Kaufen
  - Separate Eingabefelder für Startpreis und optionalen Sofort-Kaufen-Preis
  - Auswahl der Auktionsdauer (3, 5, 7, 10 Tage)
  - Auktionseinstellungen werden in Vorlagen gespeichert
* NEU: Vinted-Übertragungsmodus in den Einstellungen wählbar
  - Nutzer können zwischen KI-basierter und einfacher Übertragung wählen
  - KI-basierte Übertragung weiterhin nur für Nutzer mit Lizenz verfügbar
  - Einstellung unter Dashboard → Einstellungen → Plattformen → Vinted
* Verbesserung: Änderungen werden im Dashboard nun als PopUp angezeigt

## 5.6.9
* NEU: KI-gestützte Mehrfachbearbeitung (Beta) - Massenänderungen mit natürlicher Sprache
  - Mehrere Anzeigen gleichzeitig mit KI-Unterstützung bearbeiten
  - Änderungen in natürlicher Sprache beschreiben (z.B. "Erhöhe alle Preise um 10%")
  - Bedingte Änderungen möglich (z.B. "Wenn Preis unter 20€, dann um 5€ erhöhen")
  - Detaillierte Vorschau aller geplanten Änderungen vor der Anwendung
  - Verfügbar ab der Privat- & Business-Lizenz
* NEU: Direkte Inserierung bei KI-Anzeigenerstellung
  - Anzeigen können jetzt direkt veröffentlicht werden ohne den Kleinanzeigen-Editor zu öffnen
  - Automatischer Fallback zum Editor bei Fehlern
  - Anzeigenvorschau ist nach erfolgreicher Inserierung direkt anklickbar
  - Option in den erweiterten Einstellungen aktivierbar
* NEU: HEIC/HEIF/AVIF Bildformat-Unterstützung für KI-Anzeigenerstellung

## 5.6.8
* Verbesserung: Robustere Titel-Erkennung beim Speichern von Anzeigen
* Verbesserung: Sichere Vorlagenspeicherung mit Bildern

## 5.6.7
* NEU: KI-Übertragung von Kleinanzeigen-Vorlagen zu Vinted (Beta)
  - Direkter Transfer von Vorlagen mit einem Klick
  - Verfügbar mit Lizenz (Basic/Free nutzen die einfache Übertragung)
* NEU: Autoresponder-Status wird jetzt im Dashboard angezeigt
  - Icons zeigen an, wenn der Autoresponder geantwortet hat
  - Zusätzliche Anzeige, wenn der Interessent auf die Autoresponder-Nachricht reagiert hat
* Verbesserung: Autoresponder-Prüfintervall ist jetzt konfigurierbar (2, 3, 5, 10 Minuten)
* Verbesserung: Robusterer Autoresponder mit Retry-Mechanismus bei Verbindungsproblemen
  - Automatische Wiederholungsversuche bei temporären Fehlern (5, 10, 30 Minuten)
  - Verhindert unnötige Deaktivierung bei kurzen Verbindungsunterbrechungen
* Verbesserung: Sicherung & Wiederherstellung überarbeitet
* Verbesserung: Dark-Mode Optimierungen für den Import-Assistenten
