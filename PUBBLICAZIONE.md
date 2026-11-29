# Pubblicazione ALTIN POSA

Configurazione eseguita il 29 novembre 2026.

## Hosting
GitHub Pages sul repository `mdp-eu/Altinposa`, branch `main`, cartella `/ (root)`.
Dominio personalizzato: `www.altinposa.it`, presente anche nel file `CNAME`.
Il certificato HTTPS viene gestito da GitHub Pages. Alla preparazione della galleria la richiesta del certificato risultava in corso; verificare lo stato in Settings → Pages.

## DNS Aruba
Sono stati modificati esclusivamente i record web seguenti (TTL 1 ora):

| Tipo | Nome | Valore |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | mdp-eu.github.io |

Valori web precedenti: A `@` → `62.149.128.40`; CNAME `www` → `altinposa.it`.

## Posta preservata
Il confronto completo della zona DNS prima e dopo le modifiche non ha mostrato altre variazioni.
- MX `@` → `mx.altinposa.it`, priorità 10.
- SPF `v=spf1 include:_spf.aruba.it ~all`.
- DKIM `a1._domainkey` invariato.
- DMARC `v=DMARC1; p=none; adkim=r; aspf=r;`.
- Record mail, POP3, IMAP, SMTP, webmail e SRV invariati.
- Nameserver Aruba invariati.

Non sono stati modificati le caselle email, il servizio Aruba acquistato o le impostazioni di posta. Non è stata eseguita una prova di invio/ricezione di messaggi.

## Stato editoriale
Prima bozza con logo, 30 fotografie reali, servizi, zone e contatti telefonici/WhatsApp. Nessuna sezione preventivi. L'indicizzazione rimane esclusa finché non saranno completati i dati aziendali e l'informativa privacy.
