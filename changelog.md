## Version 1.4.24 - 5 dic 2026
##### Improvements
- riviste tabelle e css per layout e scroll

## Version 1.4.23 - 30 nov 2026
##### Improvements
- categoria modulistica gestione e colori
- recordUpdate troncato possibile log troppo lungo per il contenuto

## Version 1.4.22 - 18 nov 2026
##### Improvements
- buoni pasto aggiunti corsi di recupero in itinere

## Version 1.4.21 - 18 nov 2026
##### Improvements
- buoni pasto gestione selezione docente e intervallo
- buoni pasto costruzione query
- buoni pasto export in formato csv
- buoniPastoExport in GestOre.json

## Version 1.4.20 - 15 nov 2026
##### Improvements
- piano di lavoro label per draft, annullato, finzle, pubblicato, template
- label per Altro in menu extra comandi
- rimossi filtri e option list per stato in carenza

## Version 1.4.19 - 10 nov 2026
##### Bug Fixes
- minor fix notifica assemblea e lettera

## Version 1.4.18 - 8 nov 2026
##### Improvements
- print verbale per studente e didattica
- intestazione verbale

##### Bug Fixes
- util getLabel opzionale fix

## Version 1.4.17 - 8 nov 2026
##### Improvements
- getLabel valore default
- header segreteria ha sempre docente
- lettera carenze novembre
- richiesta assemblea verbale da verbalizzata
- email docente in agisci come docente

##### Bug Fixes
- getRealEmailAddress e str_replace per invio email
- richiesta assemblea verbale salvava corso di recupero

## Version 1.4.16 - 4 nov 2026
##### Improvements
- assemblea possibile notifica dirigente
- assemblea giorni prima da json
- assemblea attenzione rappresentanti
- assemblea verbale e email
- assemblea verbale modificabile se non verbalizzata e visualizzabile se lo e'
- email completata sezione json e riferimenti
- @carenze repository invece di email carenze
##### Bug Fixes
- rimosso in attivita.php scriptQuadroOreDovute.js 

## Version 1.4.15 - 29 ott 2026
##### Improvements
- studente classe
- richiesta assemblea
- getRealEmailAddress in util per email tipo @dirigente
- modulisticaInviaModulo e Approva con getRealEmailAddress
- flatpickr readonly bianco
- generateGuid nuovo migliorato
- $mail->CharSet = 'UTF-8'

## Version 1.4.13 - 21 ott 2026
##### Improvements
- iniziato documentoDaTemplate
- piano di lavoro anno corrente in creazione

## Version 1.4.12 - 14 ott 2026
##### Improvements
- migliorato layout richesta segreteria
- label per extra comandi configurabile
- header extra comandi da ruolo (header-da-ruolo.php che puo' essere usata altrove)
- funzione util ruoloInStringaRuoli

## Version 1.4.11 - 8 ott 2026
##### Improvements
- extra comandi da database
- aggiornato sql nuove tabelle template_documento extra_comando_categoria extra_comando
- buoniPasto flag nella sezione config nel GestOre.json

## Version 1.4.10 - 7 set 2026
##### Bug Fixes
- script corso di recupero report studenti che chiamava lettera carenze settembre 2

## Version 1.4.09 - 5 ott 2026
##### Improvements
- sportello max ore anche se inserito da segreteria
- opzione per solo modulistica "config" "modulisticaDocentiSenzaAltro" default false
##### Bug Fixes
- filtro classi per piano di lavoro select errata se db strict

## Version 1.4.08 - 27 set 2026
##### Improvements
- sospensione servizio per docente o studenti con opzione da GestOre.json
- viaggi opzioni in GestOre.json per eliminare timbro o firma dalla nomina
- gruppo inserimento ore separate per ciascun docente
##### Bug Fixes
- corsoDiRecuperoStudenteDelete che cancellava erroneamente la lezione invece dello studente

## Version 1.4.07 - 10 set 2026
##### Bug Fixes
- fix Storico Previste

## Version 1.4.06 - 5 set 2026
##### Bug Fixes
- fix corsiDiRecuperoSave e Import

## Version 1.4.05 - 4 set 2026
##### Improvements
- Sebastiano Santini - Buoni Pasto: Inserito pulsante "Buoni Pasto" per segreteria-docenti da cui è possibile visualizzare le ore fatte da un singolo docente per controllo incrociato con i buoni pasto

## Version 1.4.04 - 29 ago 2026
##### Bug Fixes
- ore totali corso di recupero in segreteria contate invece che da db

## Version 1.4.03 - 29 ago 2026
##### Bug Fixes
- sistemata interfaccia per studenti corso di recupero

## Version 1.4.02 - 26 ago 2026
##### Bug Fixes
- fix per storico fuis che si bloccava

## Version 1.4.01 - 25 ago 2026
##### Bug Fixes
- fix sulla ricerca di email in corso di recupero import

## Version 1.3.22 - 14 ago 2026
##### Improvements
- opzione importEmailStudente in json corsiDiRecupero
- import corso di recupero con nomi separati e email
- import corso di recupero check del file
- aggiornato template per import corso di recupero (versione 2.0)
- gestione dello stato creato e protocollato per il viaggio
- upload del viaggio protocollo

## Version 1.3.21 - 8 giu 2026
##### Improvements
- carenza parte dall'anno in corso

## Version 1.3.20 - 28 mag 2026
##### Improvements
- gli studenti possono scaricare il piano di lavoro della loro classe

## Version 1.3.19 - 27 mag 2026
##### Improvements
- corso di recupero gestione Lezioni
- corso di recupero gestione Studenti
##### Bug Fixes
- ruolo richiesto per report sportelli e viaggio save
- container di troppo per piano di lavoro documento

## Version 1.3.18 - 1 mar 2026
##### Improvements
- aggiunta la directory collaboratore
- aggiunto il ruolo collaboratore in index.php
- aggiunto common/header-collaboratore.php
- il ruolo di collaboratore permette di visualizzare la lista degli sportelli (ma non prenotarsi) è utile ai bidelli per vedere quali sportelli si svolgono e dove

## Version 1.3.17 - 1 mar 2026
##### Improvements
- rimossa gestione dei rimborsi spese viaggio
- aggiunto stato protocollato e rimosso stato evaso
- modificata lista e comportamento viaggio in docente e segreteria
- aggiornato viaggio nuovo e update a save
- viaggio nomina pdf e email ricostruiti
- viaggio inoltra ricostruito
- viaggio diaria pendente
- diaria liquidazione segreteria
- docente visibile per sportelli
- ore fatte sportelli ore = 0 o 1 se nessuno studente

## Version 1.3.16 - 3 gen 2026
##### Improvements
- directory di upload configurabile in GestOre.json

## Version 1.3.15 - 1 gen 2026
##### Improvements
- pagina gruppi per dirigente

## Version 1.3.14 - 13 dic 2025
##### Improvements
- corsi di recupero opzione per trasferito a novembre

## Version 1.3.13 - 4 dic 2025
##### Improvements
- generazione storico per ore previste
- fuis assegnato in attività (visibile solo a dirigente)
- fuis assegnato letto in ore previste aggiorna (per storico)
- totale in diaria prevista
##### Bug Fixes
- cdr previste read records bottone solo se modificabile
- index docente messaggio soo se previsteMessaggioDocenteCompensaOre

## Version 1.3.12 - 30 nov 2025
##### Improvements
- opzione previsteMessaggioDocenteCompensaOre e fatteMessaggioDocenteCompensaOre

## Version 1.3.11 - 28 nov 2025
##### Bug Fixes
- calcola ore docente e fuis fix per diaria prevista

## Version 1.3.10 - 17 nov 2025
##### Improvements
- json corsiDiRecuperoOreObbligatorie non fisso a 10 ore (possono essere anche 0)
##### Bug Fixes
- cdr report studenti non visualizza i voti corsi in itinere (sarebbero tutti esenti)

## Version 1.3.9 - 3 nov 2025
##### Improvements
- notifica per email carenze novembre

## Version 1.3.8 - 31 ott 2025
##### Bug Fixes
- previsteReadRcords dataCdr allineato in cdr
- emailNotificaDocente riscritto con la nuova libreria email

## Version 1.3.7 - 23 ott 2025
##### Bug Fixes
- viaggio nomina email riscritto con la nuova libreria email

## Version 1.3.6 - 6 ott 2025
##### Improvements
- sportello soloMiei altrimenti visualizza altri docenti e filtro materie

## Version 1.3.5 - 2 ott 2025
##### Improvements
- sportello check indirizzo cc per confermato o annullato

##### Bug Fixes
- corso di recupero previste read record rivisto meccanismo per solo totale
- oreFatteAggiorna corso di recupero firme in itinere messo a posto

## Version 1.3.4 - 15 set 2025
##### Improvements
- corso di recupero invio per email lettera carenze
- corso di recupero opzione per richiesta sessione novembre tramite link

## Version 1.3.3 - 3 set 2025
##### Bug Fixes
- corso di recupero pnrr ha l'aula

##### Improvements
- corso di recupero import nomi e cognomi separati con opzione in json

## Version 1.3.2 - 15 ago 2025
##### Improvements
- viaggi diaria ora considerata nei totali anche se proviene da versione vecchia (gestione viaggi completa)
- storico fuis 3 rivisto completamente utilizzando oreFatteAggiorna
- aggiunta diaria in lettura nelle attivita' ore fatte
- aggiunta materia nei corsi di recupero tabella
- nuovo oreFatteReadFuisAssegnato.php per leggere fuis assegnato e tabella da mettere in storico (potrebbe andare in altri posti)
- oreFatteReadViaggi rivista la query
- viaggioDiariaFattaReadRecords aggiunta gestione tabella per viaggi vecchio stile

## Version 1.3.1 - 13 ago 2025
##### Improvements
- viaggi diaria ora considerata nei totali anche se proviene da versione vecchia (gestione viaggi completa)
- storico fuis 3 rivisto completamente utilizzando oreFatteAggiorna
- aggiunta diaria in lettura nelle attivita' ore fatte
- aggiunta materia nei corsi di recupero tabella
- nuovo oreFatteReadFuisAssegnato.php per leggere fuis assegnato e tabella da mettere in storico (potrebbe andare in altri posti)
- oreFatteReadViaggi rivista la query
- viaggioDiariaFattaReadRecords aggiunta gestione tabella per viaggi vecchio stile

## Version 1.2.60 - 8 lug 2025
##### Bug Fixes
- studente read records problema con apostrofi

##### Improvements
- modulistica file upload
- download dei documenti caricati dall'interfaccia segreteria

## Version 1.2.59 - 8 mag 2025
##### Bug Fixes
- stampa piano di lavoro in pdf: rimossa table a causa di pagine bianche se troppo lunga

##### Improvements
- stampa titolo piano di lavoro, obiettivi minimi e programma svolto

## Version 1.2.58 - 20 mar 2025
##### Improvements
- flag obiettivi_minimi in piano_di_lavoro nel db
- selezione obiettivi minimi oppure template o docente
- migliorata interfaccia per menu filtri carenza

## Version 1.2.57 - 26 feb 2025
##### Bug Fixes
- titolo anche se non pdf
- messaggioApprovazione in modulisticaSave

##### Improvements
- mosso getEmailHead in produciTabella.php
- approva connsidera i casi gia' trattata e chiusa
- migliore visualizzazione messaggio in email
- bottone chiudi in email quando serve

## Version 1.2.56 - 13 feb 2025
##### Improvements
- modulistica separata per categorie
- modulistica flag per produci pdf e mail di avviso

##### Bug Fixes
- viaggio spesa salvataggio non funzionante

## Version 1.2.55 - 4 feb 2025
##### Bug Fixes
- sportelloChek: lettura data con 'now' non funzionante
- sportello per studente visualizzava gli sportelli sbagliati (mancava un giorno)

## Version 1.2.54 - 30 gen 2025
##### Improvements
- sportello: ora di scadenza iscrizioni

## Version 1.2.53 - 28 gen 2025
##### Improvements
- modulistica: se non richiede l'approvazione, inoltra la richiesta direttamente al destinatario
- lista richieste segreteria: filtro per anche chiuse, solo miei, solo aperte
- lista richieste con visualizzazione in attesa

## Version 1.2.52 - 23 gen 2025
##### Improvements
- lista delle richieste modulistica e gestione
- campo tipo 6 - calendario
- messaggio_respinta in messaggio
- bottone modulistica in header segreteria
- funzione produciTabella per email e lista dettaglio

##### Bug Fixes
- problemi con email con parentesi quadre che vengono ragguppate da gmail
- contatore di parole in sportelloImport
- rimosse dal titolo le parentesi quadre per problemi gmail
- save modulo compilato salva anche anno scolastico
- rivisti i comandi di approva

## Version 1.2.51 - 27 nov 2024
##### Improvements
- migliorata gestione moduli ed email

##### Bug Fixes
- problemi con __MinutiFunction
- sistemati escapePost mancanti

## Version 1.2.50 - 01 ott 2024
##### Improvements
- inserita gestione moduli prima versione
- opzione per correggere anche le previste con le regole
- gestione moduli sotto folder modulistica e ruolo modulistica

##### Bug Fixes
- viaggi diaria in previste

## Version 1.2.49 - 26 sep 2024
##### Bug Fixes
- fix per import corsi di recupero pnrr
- orePrevisteAggiorna controllo su previsioni invece che fatte

## Version 1.2.48 - 29 ago 2024
##### Improvements
- header dirigente e segreteria fuis
- studente import rimozione email
- attivita rimosso specchietto clil extra

##### Bug Fixes
- protezione per ore previste null se docente non ha ancora le ore
- php 8 per google client library

## Version 1.2.47 - 7 ago 2024
##### Bug Fixes
- 2 minor typo

## Version 1.2.46 - 31 lug 2024
##### Improvements
- valori recenti in testa per piano di lavoro
- anno corrente come default per piano di lavoro

##### Bug Fixes
- filtro classi in piano di lavoro
- piano di lavoro calcola e salva nome_classe in automatico

## Version 1.2.45 - 30 lug 2024
##### Improvements
- previsteList con oreFatteAggiorna
- orientamento in previsteList
- carenza delete

##### Bug Fixes
- some minor fixes

## Version 1.2.44 - 6 apr 2024
##### Improvements
- corso di recupero opzione per 'non richiesto'
- fatetListOreRimaste allineato per essere calcolato con il nuovo metodo di oreFatteAggiorna

## Version 1.2.43 - 5 feb 2024
##### Improvements
- header docente e segreteria per report sportelli
- filtro docente per report sportelli effettuati
- sostituzioni effettuate calcolate con le tabelle corrette

## Version 1.2.42 - 1 feb 2024
##### Improvements
- report degli sportelli effettuati fatto da segreteria

## Version 1.2.41 - 28 gen 2024
##### Improvements
- database inseriti in ore_previste_tipo_attivita i flag funzionali, con_studenti, clil, orientamento, aggiornamento
- aggiunto script calcolaOreDocenteEFuis.js per calcolare (riportando o no le tabelle) i totali di dovute previste e fatte
- scriptAttivita, scriptIndex e scriptPreviste adeguati di conseguenza
- rimossi riferimenti a oreDovuteAggiornaDocente.php oreFatteAggiornaDocente (e previste)
- oreFatteAggiorna.php legge tutte le tabelle necessarie per produrre i dati necessari di ore e fuis totali di un docente
- rifatta la lettura di ore fatte read cdr, sportelli, attivita, attribuite, viaggi, diaria, gruppi
- rivista anche la lettura di tutte le ore previste 
- fatteList non ricalcola il fuis docente ma chiama oreFatteAggiorna.php
- gruppo import export incluso orientamento, gruppo gestione incluso orientamento Template per import gruppi 4.0)
- GestOre.template.json aggiunto config gestioneOrientamento
- css aggiunto colore beige
- Start / Stop timer in Util per controllare i tempi impiegati

##### Bug Fixes
- attribuite read per previste

## Version 1.2.40 - 16 gen 2024

##### Improvements
- scriptAttivita.js aggiorna i valori di ore e fuis nello script
- scriptAttivita.js utilizza ora $.when per garantire l'ordine di esecuzione delle operazioni in sequenza
- readImporti.php e readSettings.php per essere usati da js come in scriptAttivita.js
- fuisAssegnatoGetImportoPerDocente.php per essere usato da js come in scriptAttivita.js
- attivita.php fatto spazio per fuis orientamento
- corsoDiRecuperoPrevisteReadRecords.php ora torna i dati calcolati oltre al pezzo di html per la tabella
- coreFatteClilReadAttivita.php ora torna i dati calcolati oltre al pezzo di html per la tabella
- oreFatteReadAttivita.php ora torna i dati calcolati oltre al pezzo di html per la tabella
- oreFatteReadAttribuite.php ora torna i dati calcolati oltre al pezzo di html per la tabella
- oreFatteReadGruppi ora torna i dati calcolati oltre al pezzo di html per la tabella
- oreFatteReadSostituzioni ora torna i dati calcolati oltre al pezzo di html per la tabella
- oreFatteReadSportelli.php ora torna i dati calcolati oltre al pezzo di html per la tabella
- oreFatteReadViaggi.php ora torna i dati calcolati oltre al pezzo di html per la tabella
- viaggioDiariaFattaReadRecords.php ora torna i dati calcolati oltre al pezzo di html per la tabella
- sportello import migliorato controllo errori
- NB: le ore previste per ora non sono considerate nel calcolo del fuis

## Version 1.2.39 - 13 gen 2024

##### Improvements
- sportello clil e orientamento

##### Bug Fixes
- minor fixes

## Version 1.2.38 - 10 dic 2023

##### Improvements
- aggiunto flag gruppo orientamento in db
- aggiunto flag funzionali e con_studenti in ore_previste_tipo_attivita
- gestione ore orientamento nelle fatte
- importo orientamanto per configurazione

## Version 1.2.37 - 19 ott 2023

##### Bug Fixes
- minor fixes

## Version 1.2.36 -  2023

##### Bug Fixes
- fix per prenotazione sportello con argomento deciso dal docente

## Version 1.2.35 -  2023

##### Bug Fixes
- corsi di recupero import var pnrr fix

## Version 1.2.34 - 18 set 2023

##### Improvements
- corsi di recupero lettere settembre con dompdf
- apertura lettere con bottone specifico

## Version 1.2.33 - 13 set 2023

##### Bug Fixes
- corsi di recupero voti aperti e chiusi fix

## Version 1.2.32 - 12 set 2023

##### Improvements
- Corsi di Recupero import tipo pnrr
##### Bug Fixes
- carenza e piano di lavoro filtro docenti con docenti vecchi

## Version 1.2.31 - 29 ago 2023

##### Improvements
- storico: ricostruiti allineati storico fuis e bonus
- utilizzo di dompdf per storico fuis e bonus

## Version 1.2.30 - 25 ago 2023

##### Improvements
- storico: aggiornato storico fuis e bonus, default anno corrente

## Version 1.2.29 - 30 mag 2023

##### Improvements
- json: sistemato config corsi_di_recupero
- gestione corsi di recupero pagati da provincia o da fuis
- importo stampabile vuoto se il valore è zero

## Version 1.2.28 - 24 mag 2023

##### Improvements
- template piano di lavoro rinominabile
- blocca template se finale e piani di lavoro se pubblicati
- duplica piano mette in draft e non template

## Version 1.2.27 - 7 mag 2023

##### Improvements
- indicazioni di studio
- dirigente abilita email carenza
- bottoni disabilitati in carenza

##### Bug Fixes
- salvataggio piano quando studente_id null

## Version 1.2.26 - 21 apr 2023

##### Improvements
- lettera carenze ed email

## Version 1.2.25 - 11 dic 2022

##### Improvements
- piano di lavoro

## Version 1.2.24 - 23 nov 2022

##### Improvements
- gestione gruppo completata
- inseriti gruppi clil con import ed export e template
- cacella argomento sportelli se cancello l'ultimo iscritto

## Version 1.2.23 - 25 ott 2022

##### Improvements
- gestione gruppo completata
- inseriti gruppi clil con import ed export e template
- cacella argomento sportelli se cancello l'ultimo iscritto

## Version 1.2.22 - 13 ott 2022

##### Improvements
- sportelli inseriti da docente
- gestione errori di cancellazione sportello
- inseriti i notify in _util

## Version 1.2.21 - 4 ott 2022

##### Improvements
- import delle ore assegnate

## Version 1.2.20 - 23 set 2022

##### Improvements
- corso di recupero Import - Studio Individuale
- corsiDiRecuperoVotoSettembreTuttiIDocenti nel json, se true i docenti possono inserire voti anche per gli studenti che non hanno fatto il corso con loro
- gruppi export ed import

## Version 1.2.19 - 11 set 2022

##### Improvements
- corso di recupero Studente aggiunto commento
- fuis assegnato tipo codice_citrix ed abilita

##### Bug Fixes
- corso di recupero serve voto era ignorato

## Version 1.2.18 - 30 ago 2022

##### Improvements
- aula in docente-Corso di Recupero

##### Bug Fixes
- email 200 caratteri in studente e utente

## Version 1.2.17 - 12 giu 2022

##### Improvements
- report sportelli in didattica

## Version 1.2.16 - 7 giu 2022

##### Improvements
- totale ore in filtro fatte e filtro previste

##### Bug Fixes
- attività fatte: sportelli visibile solo se configurato
- bonus: escape testo descrittori ed evidenze per passarlo al js

## Version 1.2.15 - 1 may 2022

##### Improvements
- bonus con valore variabile

## Version 1.2.14 - 22 gen 2022

##### Bug Fixes
- sportelli erano online sempre in vista docente
- segreteria sostituzioni read records nomi con gli apostrofi

## Version 1.2.13 - 6 gen 2022

##### Improvements
- import bonus csv con newlines

##### Bug Fixes
- decimali importi in previste e fatte

## Version 1.2.12 - 28 nov 2021

##### Improvements
- modifica attribuite con commento del dirigente
- fatte permette a dirigente di modificare attribuite
- corso di recupero in itinere

## Version 1.2.11 - 30 ott 2021

##### Improvements
- didattica impersona studente
- didattica dettaglio sportello con lista studenti
- miglioramento interfaccia

## Version 1.2.10 - 26 ott 2021

##### Improvements
- icone
- sportello firme

##### Bug Fixes
- corsi di recupero in previste

## Version 1.2.8 - 10 ott 2021

##### Improvements
- sportello import
- template xlsx per import sportello
- categoria sportello
- aggiornato sql

## Version 1.2.7 - 4 ott 2021

##### Improvements
- sportello online (flag)
- studente login separato (non utente)
- sportelloCheck per controllare se ci sono iscritti (incluso invio email)
- aggiunta cartella template per i modelli per import di docenti, studenti, gruppi e corsi di recupero

## Version 1.2.6 - 25 set 2021

##### Improvements
- corso di recupero per didattica in menu
- lettera carenze opzione senza firma docente
- import corsi di recupero senza lezioni per studio individuale (solo verifica)
- import di gruppi

## Version 1.2.5 - 8 ago 2021

##### Improvements
- allineato funzionamento storico con modifiche ultime versioni
- calcolo sostituzioni in calcolaFuisDocente()
- controllo flag rimuovi_fatte_eccedenti_previsione in calcolaFuisDocente()
- ruota il file di log al nuovo anno

## Version 1.2.4 - 9 mar 2021

##### Improvements
- aggiunta folder doc e inserito sql per setup database

## Version 1.2.3 - 11 feb 2021

##### Improvements
- aggiornata gestione CLIL in fatte per calcolo fuis
- gestione commenti dirigente nelle ore fatte
- ultimo controllo calcolato e segnalato in ore fatte

##### Bug Fixes
- controllo data sportello > oggi

## Version 1.2.2 - 4 feb 2021

##### Improvements
- opzione gestione semplificata diaria
- calcolo differenze fuis rimanente in fatte

##### Note
- necessita aggiornamento del database

## Version 1.2.1 - 30 gen 2021

##### Improvements
- aggiunto opzione accetta_funzionali_per_con_studenti default false
- aggiunto opzione segnala_fatte_eccedenti_previsione default false
- aggiunto opzione rimuovi_fatte_eccedenti_previsione default false

## Version 1.2.0 - 7 gen 2021 - Panda - Import

##### Improvements
- ore attirbuite separate, inserite in fatte e previste, con aggiornamento possibile da dirigente
- segreteria: import docenti da file excel
- dirigente: import criteri bonus da file excel
- didattica: list, gestione studenti e import da file excel
- merge gestione sportelli

## Version 1.1.2

##### Improvements
- corsi di recupero firmati default on
- corsi di recupero primo totale anche maggiore di 10 se serve

## Version 1.1.1 - 24 set 2020

##### Improvements
- gruppi modificabili da responsabile gruppo
- importi totali per dirigente sulla lista previste
- changelog (questo file)

##### Bug Fixes
- versione se non trovata
- error page

## Version 1.1.0 - 20 set 2020 - Pythia - Gestione Previste

##### Improvements
- Storico Bonus e Fuis
- Import e gestione Corsi di Recupero da segreteria
- Completa revisione delle ore previste (docente + dirigente)
- Gestione separata previsione diaria viaggi
- Corsi di Recupero ore assegnate in automatico e scelta per eccedenti le 10 ore
- Importi separati per ciascun anno sul database
- Inserito Version

## Version 1.0.0 - 13 ago 2020 - Prima release ufficiale

##### Improvements
- Anno Scolastico: aggiunto cambio anno
- Corsi di Recupero: import e gestione da segreteria
