<div>
`(hybrid)root@touchme:/home/lordix/hybridunifier_changed# docker restart crypto_hybrid_unifier
crypto_hybrid_unifier
</div>

(hybrid)root@touchme:/home/lordix/hybridunifier_changed# python3  easymode.py

============================================================
           DIFFIE-HELLMAN KEY EXCHANGE CHALLENGE
============================================================
Gehe Schritt für Schritt durch den vollständigen Ablauf.

Weiter mit ENTER...

============================================================
             SCHRITT 1: DH-PARAMETER VOM SERVER
============================================================
Server Response: {
  "g": "0x2",
  "p": "0xe208e85fed6b2fd71d946148e8a264d3d45e47b0645fa636e23d82a9f0f41dfd5b4da21359391ebf887f9413b2979beb"
}
Generator (als Zahl) g = 2
Primzahl (als Zahl) p = 34789939152380816110558432440153043805120622930850210507461532432971711489356728768611962717070203210505352004475883 (116 Ziffern)
Merke: g ist der Generator, p unser Zahlenraum (Primzahl). Beides zusammen ist das öffentliche Orange.

Weiter mit ENTER...

============================================================
             SCHRITT 2: DEIN PRIVATER SCHLÜSSEL
============================================================

In welchem Zahlenraum muss dein privater Schlüssel sich befinden?
[A] Zwischen 0 und Unendlich.
[B] Egal, beliebige Zahl.
[C] Zwischen 2 und p-2.
[D] Zwischen g und p.
Deine Antwort (A, B, C oder D): C
Korrekt!
Dein zufälliger privater Schlüssel b lautet:
10994043031601221378850267302416846997536102348323686473897078864442293408627471359619250877160431186709721576290711
DEINE AUFGABE: Notiere b für alle weiteren Rechnungen und deine Doku!

Weiter mit ENTER...

============================================================
           SCHRITT 3: DEIN ÖFFENTLICHER SCHLÜSSEL
============================================================
DEINE AUFGABE: Berechne B = g^b mod p (g = 2, b = 10994043031601221378850267302416846997536102348323686473897078864442293408627471359619250877160431186709721576290711, p = 34789939152380816110558432440153043805120622930850210507461532432971711489356728768611962717070203210505352004475883) und gib das Ergebnis ein.
Dein Wert B = 16556600844886670885148216846375049167417388469342821522759284645263513450162497991672153289399648005572916650285281
(Dein übermittelter Wert B: 16556600844886670885148216846375049167417388469342821522759284645263513450162497991672153289399648005572916650285281)

Weiter mit ENTER...

============================================================
               SCHRITT 4: SCHLÜSSELAUSTAUSCH
============================================================
Volle Serverantwort:
{
  "server_public_key": "0x2ddade7da7512d01231a161ec45acdb388b68d18e60768a8491769acc70e904435ca86ab00cf0be2ac72fcd4962ddabc",
  "status_code": 200,
  "success": "A secure session was successfully established. There will be E2E encryption for the rest of the communication."
}
Server-öffentlicher Schlüssel A:
7057723895368054187683716950841499710848270621915164596110083849655091207193145299685670918902013524238300389169852
DEINE AUFGABE: Notiere den Wert von A für die nächste Berechnung.

Weiter mit ENTER...

============================================================
            SCHRITT 5: DAS GEMEINSAME GEHEIMNIS
============================================================
DEINE AUFGABE: Berechne S = A^b mod p (A = 7057723895368054187683716950841499710848270621915164596110083849655091207193145299685670918902013524238300389169852, b = 10994043031601221378850267302416846997536102348323686473897078864442293408627471359619250877160431186709721576290711, p = 34789939152380816110558432440153043805120622930850210507461532432971711489356728768611962717070203210505352004475883)
Dein Wert S = 28027760678039849608958174943702189888114866202040692559973362131882720477695636188323618937866225512439847229862722
Dein eingegebener Wert S:
28027760678039849608958174943702189888114866202040692559973362131882720477695636188323618937866225512439847229862722

Weiter mit ENTER...

============================================================
             SCHRITT 6: SESSION-KEY MIT SHA256
============================================================
Jetzt SHA256 von S (als Text, keine Leerzeichen) bilden. 64 Hex-Zeichen Output!
DEINE AUFGABE: Berechne session_key = sha256(str(S).encode()).digest() und gib den Hash ein.
Dein session_key (Hex-String, 64 Zeichen): 9c83aa85f7fca31500093b78164dd30084156dd3340f4fc7dc2d369c03a70f21

Weiter mit ENTER...

============================================================
        SCHRITT 7: CHALLENGE-ABRUF UND ENTSCHLÜSSELN
============================================================
Volle Serverantwort: {
  "encrypted_challenge": "CFkik2ZszgpHtgwTrIKbw5phqbozJcidrYuD0pibxE5JFw+VshmneAo7nEtNHf6z"
}
encrypted_challenge (Base64):
CFkik2ZszgpHtgwTrIKbw5phqbozJcidrYuD0pibxE5JFw+VshmneAo7nEtNHf6z
encrypted_challenge (Hex):
08592293666cce0a47b60c13ac829bc39a61a9ba3325c89dad8b83d2989bc44e49170f95b219a7780a3b9c4b4d1dfeb3
DEINE AUFGABE: Entschlüssele die Challenge eigenständig mit deinem session_key. Welche Chiffre benutzt wird, kannst du im Servercode im Ordner challenge herausfinden. Es handelt sich hierbei um die gängigste Chiffre bei solcehn E2E-Verbindungen. Das IV sind die ersten 16 Bytes der Hex-Ausgabe.
Dein entschlüsseltes Challenge-Resultat (Hex, vollständiger String): beb44f2f320512489d6ed5e6767be8b8a686000a6fe2b3c9

Weiter mit ENTER...

============================================================
         SCHRITT 8: FLAG-ANFRAGE UND ENTSCHLÜSSELN
============================================================
Serverantwort: {
  "packet_data": "owTwpOM6fQKkKj5LWQOULTUik245fpfXr5DVyb+MXpJXP+hOYMrHpWHRhLnKYoVm"
}
encrypted_flag (Base64):
owTwpOM6fQKkKj5LWQOULTUik245fpfXr5DVyb+MXpJXP+hOYMrHpWHRhLnKYoVm
encrypted_flag (Hex):
a304f0a4e33a7d02a42a3e4b5903942d3522936e397e97d7af90d5c9bf8c5e92573fe84e60cac7a561d184b9ca628566
DEINE AUFGABE: Entschlüssele die Flag mit deinem session_key und notiere das Ergebnis.
Dein Flag (im Klartext): MR{ich-bin-eine-flag}
Geschafft! Dokumentiere alle Werte und Schritte sauber.

(hybrid)root@touchme:/home/lordix/hybridunifier_changed#`
