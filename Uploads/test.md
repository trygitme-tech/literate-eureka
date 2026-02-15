Implementierung einer Passwortsicherheitsrichtlinie bei TryGit.me GmbH
Deckblatt
Projektarbeit IHK Cyber Security Advisor
MIND_Refined
Digital Education for a Digital Working Environment
IHK
Richtlinie zur Passwortsicherheit
zur Erlangung der Zertifizierung
IHK Cyber Security Advisor
Vorgelegt von:
Mark Richter
Eingereicht am:
05.12.2025
Kurs: WB CS11
Dokumenteneigenschaften
Eigenschaft 
Wert 
Titel
Passwortsicherheitsrichtlinie für TryGit.me GmbH
Dokumentebene
Strategisch-OperativKategorieIT-Sicherheit,ZugangskontrolleKlassifizierungIntern (SK-1)   ReferenzdokumenteISO 27001, BSI-Grundschutz, NIST SP 800-63BVerantwortlicherMark Richter (IT-Leiter & ISB)AnsprechpartnerMark Richter (IT-Sicherheitsbeauftragter)In Kraft seit05.12.2025Gültigkeit12 MonateSchriftartCalibri (einheitlich 12 pt)Zeilenabstand1,0 (einfach)TextausrichtungBlocksatzSeitenränder2,5 cm (links, rechts, oben, unten)
Inhaltsverzeichnis

Unternehmensvorstellung - TryGit.me 4
    1.1 Vorstellung des Unternehmens 
    1.2 IT-Infrastruktur 
Ausgangssituation und Problemanalyse .
Projektbeschreibung und Ziele 
Schutzbedarfsanalyse 
Soll-/Ist-Abgleich 
Risikoanalyse 
Lösungskonzept 
Implementierungsplan 
Erfolgsmessung und Metriken 
Fazit und Ausblick 
Literaturverzeichnis 
Anhänge 

1. Unternehmensvorstellung - TryGit.me

1.1 Vorstellung des Unternehmens
Die TryGit.me GmbH ist ein kleines, agiles IT-Sicherheitsunternehmen mit Sitz in Magdeburg, Sachsen-Anhalt, das sich auf CCTV-Sicherheitskameras spezialisiert hat und Lösungen für Überwachung in kommerziellen und privaten Bereichen anbietet. Gegründet im Jahr 2022 mit rund 14 Mitarbeitenden in CCTV-Expertise und Cybersicherheit, konzentriert sich TryGit.me auf den Verkauf von CCTV-Ausrüstung, Audits zur Bewertung von Systemschwachstellen, Schulungen zu Systembedienung und Prozessoptimierungen, sichere Speicherlösungen für Videodaten, Remote-Support für Wartung, Penetrationstests (Pentests) zur Simulation von Angriffen sowie SIEM-Unterstützung für Echtzeit-Überwachung und Incident-Response. Vor kurzem ereignete sich ein Dictionary-Angriff, bei dem ein unsicheres Passwort kompromittiert wurde. Dieser Vorfall unterstreicht die Dringlichkeit einer robusten Passwortrichtlinie. Daher entwickelt TryGit.me nun eine neue Passwortsicherheitsrichtlinie nach ISO 27001 und den Empfehlungen des BSI aus 2025, um den Schutz für Mitarbeitende und Kunden zu verbessern, mit Fokus auf lange Passphrasen und MFA statt routinemäßiger Wechsel.
1.2 IT-Infrastruktur
Die unternehmenseigene IT-Infrastruktur unterteilt sich in sensible und nicht-sensible Bereiche:
Sensible Bereiche:

Physische Server: Alle von TryGit.me verwendeten Server speichern und verarbeiten vertrauliche Videodaten, Kundendaten oder Konfigurationsdateien für CCTV-Systeme.
Zentrales Datenbankmanagementsystem (DBMS): Verwaltung sämtlicher interner Daten und sensibler Kundendaten, einschließlich Footage-Metadaten, persönlicher Identifikationsinformationen und Transaktionsdaten.
Netzwerkgeräte (Switche, Router, AP): Verwaltung der Netzwerkinfrastruktur, die kritische Kommunikationswege und Datenflüsse für CCTV-Übertragungen sichert.
Arbeitsgeräte von Administratoren¹ (Laptops und Workstations): Geräte von Administratoren besitzen höhere Berechtigungen, die einem höheren Schutzbedarf unterliegen.

Diese sensiblen Bereiche sind durch strenge Passwortrichtlinien geschützt, um die Integrität und Sicherheit der Daten sicherzustellen, einschließlich MFA gemäß ISO 27001.
Nicht-sensible Bereiche:

Normale Benutzer² Arbeitsgeräte (Laptops und Workstations): Geräte für die tägliche Arbeit: Da sensible Informationen ausschließlich serverseitig gespeichert werden, sind diese Geräte als nicht sensibel eingestuft.
Mobiltelefone: Ausgestattet zur Kommunikation, enthalten keine hochsensiblen Daten.

Diese nicht-sensiblen Bereiche nutzen ebenfalls Passwörter, jedoch mit weniger strengen Anforderungen.
¹ ADMINISTRATOREN: ISB, IT-Systemadministrator und IT-Abteilungsleiter
² NORMALE BENUTZER: Alle Mitarbeiter inklusive Geschäftsführung exklusiv Administratoren.
2. Ausgangssituation und Problemanalyse

2.1 Aktuelle Herausforderungen
TryGit.me wächst rasant und die Sicherheitsanforderungen nehmen kontinuierlich zu, insbesondere durch den Umgang mit sensiblen Videodaten aus CCTV-Systemen. Die bestehenden Sicherheitsmaßnahmen basieren primär auf einfachen Passwortrichtlinien ohne MFA. Dies stellt folgende Herausforderungen dar:

Unzureichende Passwortkomplexität: Kurze Passwörter ohne ausreichende Zeichenvielfalt sind anfällig für Dictionary-Angriffe.
Routinemäßige Wechsel: Führen zu schwächeren Passwörtern, wie das BSI 2025 warnt.
Fehlende MFA: Erhöht Risiken bei Kompromittierung.
Dezentralisierte Verantwortung: Keine einheitliche Richtlinie für CCTV-Speicher und Remote-Zugriffe.
Compliance-Anforderungen: Kunden erwarten ISO 27001 und BSI-Konformität für Datenschutz in Surveillance-Systemen.

2.2 Identifizierte Schwachstellen
Eine durchgeführte Risikoanalyse identifizierte folgende kritische Schwachstellen:
Risiko-IDBeschreibungAuswirkungWahrscheinlichkeitScoreR-001Unverschlüsselte DatenkommunikationKritischHoch24R-002Fehlende Multi-Faktor-AuthentifizierungKritischHoch24R-003Unzureichende Logging & MonitoringHochMittel15R-004Fehlende NetzwerksegmentierungHochHoch20R-005Schwache PasswortrichtlinienMittelMittel12
Table 1: Identifizierte Schwachstellen bei TryGit.me

3. Projektbeschreibung und Ziele

3.1 Projekttitel
"Implementierung einer Passwortsicherheitsrichtlinie für sichere Datenverwaltung bei TryGit.me GmbH"
3.2 Projektkontext
Dieses Projekt adressiert die Notwendigkeit, die Passwortsicherheit von TryGit.me von einfachen Richtlinien zu einem robusten Framework zu transformieren, basierend auf BSI 2025 und ISO 27001. Der Ansatz betont "Qualität vor Häufigkeit" und MFA, um Risiken wie Dictionary-Angriffe zu minimieren.
3.3 Übergeordnete Ziele
Strategische Ziele:

Risikoreduzierung: Minimierung von Passwort-basierten Vorfällen durch starke Richtlinien.
Compliance-Erfüllung: Erfüllung von ISO 27001 und BSI-Anforderungen für Kundenakquisition.
Vertrauensaufbau: Demonstration von Expertise in CCTV-Sicherheit.
Geschäftskontinuität: Sicherstellung der Verfügbarkeit sensibler Videodaten.

Operative Ziele:

Implementierung von MFA für alle Systeme.
Etablierung langer Passphrasen und sicherer Speicherung.
Schulung zu BSI-konformen Praktiken.
Integration mit SIEM für Monitoring.
Dokumentation und Zertifizierung nach ISO 27001.

3.4 Spezifische Projektziele (SMART-Kriterien)

S (Specific): Implementierung einer Richtlinie mit Fokus auf MFA und Passphrasen.
M (Measurable): 100% MFA-Abdeckung; 95%+ Compliance in Audits.
A (Achievable): Mit 14 Mitarbeitern und externem Support durchführbar.
R (Relevant): Direkte Relevanz für Datenschutz in CCTV.
T (Time-bound): Implementierung in 6 Monaten; Zertifizierung in 12 Monaten.

4. Schutzbedarfsanalyse

4.1 Datenklassifizierung
DatentypLokationKlasseImpactMaßnahmenKundendaten (PII)DBMS, CloudStreng vert.KritischVerschlüsselung, MFA, DLPFinanzdatenDBMS, FSStreng vert.KritischMFA, RBAC, AuditPenetration-ReportsPhys. ServerVertraulichHochTLS, Zugriffskontr.Quellcode & IPGit-RepoVertraulichHochCode-Signing, BackupKonfigurationsdateienNetzwerkVertraulichHochVerschlüsselung, ACLMitarbeiterdatenHR-SystemVertraulichMittelRollenbasiert, DSGVOSystem-LogsSIEMInternMittelZentral-MonitoringMarketing-MaterialWebserverÖffentlichNiedrigKeine Spezial.
Table 2: Tab. 4.1: Datenklassifizierung nach ISO 27001
4.2 Asset-Inventarisierung

Kritische Systeme: 5 physische Server, 2 Virtualisierungshosts, 20+ VM-Instanzen.
Netzwerkkomponenten: 4 Switche, 2 Router, 6 WiFi-Access Points.
Endgeräte: 14 Workstations, 10 Laptops, 14 Mobilgeräte.
Speichersysteme: 4 externe Speicher-Arrays, Cloud-Storage.
Sicherheitstools: Firewall, IDS/IPS, SIEM, Vulnerability Scanner.

5. Soll-Ist-Abgleich

5.1 Passwortrichtlinie-Anforderungen vs. Aktuelle Implementierung
AnforderungSOLLISTStatusMaßnahmenPassword Length & ComplexityMin. 20 Zeichen für Passphrasen oder 8 mit 4 Zeichenarten (BSI/ISO 2025)Oft 8-10 Zeichen, begrenzte KomplexitätPartial (3)Durchsetzen via Passwort-Manager und Audits; Schulungen zu CCTV-Datenschutz integrieren, gängige Passwörter blockieren.Change FrequencyNur bei Kompromittierung (BSI 2025)Quartalsmäßige ZwangswechselMinimal (2)Umstellung auf ereignisbasierte Änderungen, um schwächere Passwörter zu vermeiden und Benutzercompliance zu verbessern.Multi-Faktor AuthenticationObligatorisch für allen Zugriff (ISO 27001 A.5.17)Nur für AdminsPartial (3)Firmenweite Einführung mit Tools wie Azure AD, priorisiert für CCTV-Speicherzugriffe und Remote-Support.Password StorageGehasht mit starken Algorithmen (z. B. Argon2, bcrypt; ISO/BSI)Standard-HashingGood (4)Upgrade auf Argon2 oder bcrypt für Videodaten-Server, Plaintext-Speicherung verbieten.User TrainingRegelmäßig (jährlich) zu sicheren Praktiken (ISO)Nur initialMinimal (2)Jährliche Sitzungen zu Passphrasen und MFA, angepasst an CCTV-Szenarien wie Remote-Support.
Table 3: Tab. 5.1: Soll-Ist-Vergleich Passwortsicherheit

6. Risikoanalyse

6.1 Identifizierte Risiken nach Priorisierung
Kritische Risiken (Aktion erforderlich):

R-001: Dictionary Attacks on Weak Passwords
R-002: Password Reuse Across Accounts
R-003: Insider Threats from Shared Credentials

Hohe Risiken (zeitnah adressieren):

R-004: Phishing Leading to Compromise
R-005: Data Leak from Insecure Storage

6.2 Risikoberechnung (Auszug)
Risiko-IDImpactWSKExposureScoreR-001541.000.000€20R-00244500.000€16R-00353750.000€15
Table 4: Tab. 6.2: Risikoberechnung Passwortsicherheit

7. Lösungskonzept

7.1 Passwortrichtlinie-Architektur
Das Konzept basiert auf fünf Säulen:

Identity: Zentrale Verwaltung mit Passwort-Managern.
Authentication: MFA und Passphrasen.
Storage: Encryption-at-rest mit Argon2.
Monitoring: SIEM-Integration für Zugriffslogs.
Training: Regelmäßige Schulungen zu BSI-Praktiken.

7.2 Technische Implementierung
Phase 1 (Monat 1-2): Policy-Definition

Erstellung von Richtlinien basierend auf BSI/ISO.
Phase 2 (Monat 2-3): MFA-Rollout
Deployment von Azure AD für MFA.
Phase 3 (Monat 3-4): Storage-Upgrade
Hashing-Algorithmen aktualisieren.
Phase 4 (Monat 4-5): Monitoring
SIEM-Integration.
Phase 5 (Monat 5-6): Training & Audit
Schulungen und ISO-Vorbereitung.

8. Implementierungsplan

8.1 Projektphasen nach IHK-Standard

PhaseZeitraumKernaufgabenPrüfungsrel.InformationWo. 1Anforderungsanalyse, Stakeholder-InterviewsJaPlanungWo. 2-3Richtlinien-Design, RessourcenplanungJaDurchführungWo. 4-20Implementierung der 5 PhasenJaKontrolleWo. 21Testing, Audits, Compliance-ChecksJaAbschlussWo. 22-24Dokumentation, Lessons Learned, Go-LiveJa
Table 5: Tab. 8.1: Projektphasen nach IHK-Standard
8.2 Ressourcenplanung
Projektteam:

1 Projektmanager (IT-Leiter Mark Richter)
1 Security Engineer (intern)
1 System Administrator
1 externe Berater (10 Tage)
IT-Security-Beauftragter (Teilzeit)

Budgetrahmen (geschätzt):

Softwarelizenzen: 10.000€
Externe Beratung: 15.000€
Interne Ressourcen: 20.000€
Gesamtbudget: ~45.000€

9. Erfolgsmessung und Metriken
   9.1 Key Performance Indicators (KPIs)

MFA-Abdeckung: Ziel 100%; Start: 20%; Monat 3: 50%; Monat 6: 100%.
Mean-Time-to-Detect (MTTD): Reduktion von 48 Stunden auf 4 Stunden.
Policy-Compliance: Ziel 98%+ Einhaltung.
Sicherheitsvorfälle: Ziel 70% Reduktion (nach 6 Monaten).
Audit-Befunde: Ziel ISO 27001 Audit ohne kritische Abweichungen.

9.2 Monitoring & Reporting

Monatliche Statusberichte.
Quartalsweise KPI-Dashboards.
Jährliche Compliance-Audits.

10. Fazit und Ausblick
    10.1 Zusammenfassung
    Die Implementierung einer Passwortsicherheitsrichtlinie bei TryGit.me stellt einen strategischen Wendepunkt dar. Durch den Übergang zu BSI- und ISO-konformen Praktiken wird das Unternehmen sicherer und positioniert sich als vertrauenswürdiger Partner in CCTV-Sicherheit. Das Projekt minimiert Risiken und ermöglicht Zertifizierung.
    10.2 Erwartete Ergebnisse
    ✓ Robuste Passwortrichtlinie implementiert.
    ✓ ISO 27001 Zertifizierung erreichbar.
    ✓ Vorfallrate um 70%+ reduziert.
    ✓ SIEM-Monitoring in Betrieb.
    ✓ Compliance mit BSI und DSGVO nachgewiesen.
    10.3 Lessons Learned & Nächste Schritte
    Kritische Erfolgsfaktoren:

Executive Support durch Mark Richter.
Regelmäßige Schulungen.
Kontinuierliches Monitoring.

Geplante Folgeprojekte:

Erweiterung zu Passkeys.
KI-basierte Threat Detection.
Quantum-safe Verschlüsselung.

11. Literaturverzeichnis

[1] BSI. (2025). Sichere Passwörter erstellen. https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Sichere-Passwoerter-erstellen/sichere-passwoerter-erstellen_node.html
[2] BSI. (2025). Passwortwechseln war gestern. https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2025/250131_Passwortwechsel_next-level.html
[3] Scytale. (2025). ISO 27001 Password Requirements. https://scytale.ai/center/iso-27001/iso-27001-password-requirements/
[4] Sprinto. (2025). ISO 27001 Password Policy. https://sprinto.com/blog/iso-27001-password-policy/
[5] Specops. (2025). BSI Empfehlungen für starke Passwörter. https://specopssoft.com/de/blog/empfehlungen-des-bsi-fur-starke-passworter-im-unternehmen-kontrolle-ist-uberlebenswichtig/
Anhänge
A. Projektantrag & Genehmigung
Genehmigt durch: Mark Richter, IT-Leiter & IT-Sicherheitsbeauftragter
Unterschrift: _________________
Datum: 05.12.2025
Betreuender ISB: Mark Richter
Unterschrift: _________________
B. Netzwerk-Architekturdiagramm (Konzeptionell)
┌─────────────────────────────────────────────────────────┐
│ Internet / External Traffic │
└────────────────────┬────────────────────────────────────┘
                     │
            ┌────────▼────────┐
            │ Edge Firewall   │ (Threat Prevention)
            └────────┬────────┘
                     │
        ┌────────────┼────────────┐
        │              │               │
   ┌────▼───┐  ┌─────▼─────┐   ┌──▼───┐
   │ DMZ    │  │ Trust     │   │ IoT  │
   │ Zone   │  │ Zone      │   │ Zone │
   └────┬───┘  └─────┬─────┘   └──┬───┘
        │              │               │
   ┌────▼─────────────────────────▼───┐
   │ Passwortrichtlinie Control       │
   │ (MFA & Hashing Layer)            │
   └────┬────────────────────────────┬┘
        │                              │
   ┌────▼─────┐             ┌────────▼──┐
   │ SIEM &   │             │ Endpoint  │
   │Monitoring│             │ Protection│
   └──────────┘             └───────────┘
C. Selbstständigkeitserklärung
Hiermit erkläre ich, Mark Richter, dass ich die vorliegende Projektarbeit selbstständig und ohne unzulässige fremde Hilfe angefertigt habe. Alle verwendeten Quellen und Hilfsmittel sind durch Zitierung kenntlich gemacht.
Unterschrift und Datum