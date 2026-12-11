# Horror Night Web – Entwicklungsstand 1.0
Statische PWA, kein Firebase. Über HTTPS hosten (z.B. GitHub Pages). PeerJS-CDN und öffentlicher PeerJS-Signalisierungsdienst werden benötigt; Verfügbarkeit und kostenlose Nutzung nicht garantiert. Kein eigener PC während des Spiels. Keine dauerhafte Online-Datenbank. Lokale Sitzungsdaten werden bei empfangenem Filmende gelöscht; nicht verbundene Geräte können alte Daten behalten. Browser-/Gerätetests fehlen. Einladung derzeit langer Code oder kopierbarer Link; QR, kurze Codes, genaue Endabrechnung und robuste Wiederverbindung noch ausstehend. Keine bezahlten Dienste eingerichtet. Spielleiter muss erreichbar bleiben. Peer-Identität ist nicht kryptografisch an Spieler gebunden. Nicht öffentlich als fertige App einsetzen.

## Version 1.1
Sechsstellige Codes (PeerJS-ID; Kollision kann Erstellung verhindern), QR-Einladungslink über externe QRCode-Bibliothek, Wiederverbindungsversuche mit Timeout, Endabrechnung in Punkten. QR kann mit der normalen Smartphone-Kamera geöffnet werden; kein integrierter Scanner. Externe Bibliothek und PeerJS nicht im Browser getestet. GitHub Pages: Inhalt dieses Ordners in ein Repository hochladen, Settings > Pages > Deploy from a branch, Hauptbranch und Root auswählen. Kein Hosting eingerichtet. JavaScript-Syntax und zwei Abrechnungsfälle lokal geprüft.

Version 1.2: Navigation, Live-Spielstand und Tipps auf allen Spielseiten, Figurenverwaltung, Rundendetails. Smartphone- und Netzwerktests ausstehend.

## Version 1.3
Anzeige in CHF statt Punkten; Einsatz CHF 5.00. Berechnung unverändert in ganzzahligen Rappen, Rest-Rappen werden deterministisch verteilt. Keine integrierten Zahlungen. Vor einem neuen Filmabend alle Geräte aktualisieren.

## Version 1.4 – Firebase Testversion
Firebase Auth anonym und Realtime Database. Regeln aus firebase-rules.json in Firebase veröffentlichen, nicht öffentlich öffnen. GitHub Pages bleibt. Spieler können bei offline befindlichem Host tippen, Host-Aktionen benötigen dessen Internet. Keine Offline-Wetten. Host löscht den Filmabend nach gemeinsamer Sichtung der Endabrechnung manuell; abgebrochene Filmabende bleiben bis zur manuellen Löschung gespeichert. Anonyme Auth-Konten bleiben separat bestehen. Sechsstelliger Code ist kein starker Geheimschutz; wer ihn kennt oder errät, kann beitreten. Host ist vertrauenswürdig vorausgesetzt. Keine Live- oder Regel-Emulator-Tests durchgeführt. Vor produktiver Nutzung mit Testspiel ohne Geld prüfen. Alte 1.3-Sitzungen werden nicht migriert.
