# brain-dump

Mod per Claude Code con due comandi:

- `/braindump <prompt grezzo>` — prende un prompt scritto di getto, fa domande sui punti critici o poco chiari, poi lo riscrive come prompt chiaro e pronto da copiare. Non lo esegue senza il tuo sì.
- `/nuovo-progetto <idea>` — avvia un nuovo progetto: brain dump dell'idea (domande + brief chiaro), poi Superpowers (brainstorming, poi piano di lavoro).

`/nuovo-progetto` usa le skill del plugin [Superpowers](https://github.com/obra/superpowers): installalo per avere la seconda fase.

## Installazione

Al prompt di una sessione Claude Code nel terminale:

```
/plugin install brain-dump --marketplace Fin-for/brain-dump
```

Rispondi `y` per aggiungere il marketplace, poi scegli lo scope (Invio = utente).

Da una shell:

```
claude plugin install brain-dump --marketplace Fin-for/brain-dump
```

Nell'app desktop, dove `/plugin` non funziona: clicca + accanto alla casella del prompt, poi Plugins, Add marketplace con `Fin-for/brain-dump`, poi Add plugin.
