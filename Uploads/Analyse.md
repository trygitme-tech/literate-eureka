# Analyse

THM **Windows Internals** – du willst die **exakten Antwort-Strings** (copy/paste) und die **präzisen Werkzeuge/Schritte** zur Verifikation.

# Hypothese

Alle Fragen basieren auf dem bereitgestellten `Logfile.PML` (Procmon), PE-Analyse von `notepad.exe` (Detect It Easy) und einer kleinen Injection-Übung. Die bekannten, stabilen Antworten sind unten konsolidiert.

# Plan

1. Procmon-Log öffnen → Prozessbaum & Filter nutzen.

2. DiE auf `notepad.exe` → Header/Sections lesen.

3. `inject-poc.exe` ausführen → Flag abgreifen.

4. Untenstehende Strings eintragen.

---

## Lösungen (kopierfertig, exakt)

### Task 2 – Processes

- **PID von `notepad.exe`:** `5984` ([cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"), [Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **Parent PID:** `3412` ([cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"), [Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **Integrity Level:** `High` ([cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"), [Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

### Task 3 – Threads

- **Thread-ID des ersten Threads von `notepad.exe`:** `5908` ([cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"))

- **Stack-Argument (für obigen Thread):** `6584` ([cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"))

### Task 4 – Virtual Memory

- **Max. virtueller Adressraum (32-bit x86):** `4 GB` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **Default-Flag zur Reallokation des User-Adressraums:** `increaseuserva` *(THM akzeptiert auch `increaseUserVA`)* ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"), [cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"))

- **Base Address von `notepad.exe`:** `0x7ff652ec0000` ([cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"))

### Task 5 – DLLs

- **Base Address von `ntdll.dll` (aus `notepad.exe`):** `0x7ffd0be20000` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **Size von `ntdll.dll` (aus `notepad.exe`):** `0x1ec000` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **Anzahl geladener DLLs durch `notepad.exe`:** `51` ([cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"))

### Task 6 – Portable Executable (PE)

- **Komponente, die „This program cannot be run in DOS mode“ ausgibt:** `DOS Stub` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **Entry Point (DiE):** `000000014001acd0` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **NumberOfSections:** `0006` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **Virtuelle Adresse von `.data`:** `00024000` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

- **String an Offset `0001f99c`:** `Microsoft.Notepad` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"))

### Task 7 – Interacting with Windows Internals

- **Flag von `inject-poc.exe`:** `THM{1Nj3c7_4lL_7H3_7h1NG2}` ([Just another island on the internet](https://simontaplin.net/2024/09/22/answers-for-the-tryhackme-windows-internals-room/?utm_source=chatgpt.com "Answers for the TryHackMe Windows Internals Room"), [cyb3rm3.com](https://www.cyb3rm3.com/w1nd0w51nt3rnal5?utm_source=chatgpt.com "w1nd0w51nt3rnal5"))

---

## Kommando/Code (Verifikation)

```bat
:: Procmon-Log laden (silent) und GUI öffnen
procmon.exe /OpenLog "C:\Users\Public\Desktop\Logfile.PML" /Quiet

:: In Procmon:
:: - Tools -> Process Tree -> 'notepad.exe' markieren -> PID/PPID/Integrity ablesen
:: - Filter: "Process Name is notepad.exe" + "Operation is Load Image"
::   -> Base Address/Size bei 'Path = *\ntdll.dll' (Properties -> Image)
::   -> Count der '.dll' Load Image-Events = geladene DLLs

:: Detect It Easy (DiE) – PE-Header von notepad.exe
die.exe "C:\Windows\System32\notepad.exe"
:: Ablesen:
:: - EntryPoint, NumberOfSections, Section '.data' (VirtualAddress), Strings (Offset 0x0001f99c)

:: Injection-POC ausführen (Konsole als Benutzer)
inject-poc.exe
:: Ausgabe enthält direkt die Flag.
```

Wenn einzelne Antworten nicht akzeptiert werden, poste mir die **exakte Fragennummer mit Formatvorgabe** – ich liefere sofort den korrigierten String.
