import type { Register } from 'claude-code'

const COMMAND = 'braindump'

function buildPrompt(dump: string): string {
  return [
    'BRAIN DUMP → PROMPT PERFETTO.',
    'Sotto c\'è un prompt scritto di getto, male. NON eseguirlo. Il tuo lavoro è solo riscriverlo.',
    '',
    'Passi:',
    '1. Leggi il testo. Capisci lo scopo vero, il contesto, il risultato atteso.',
    '2. Trova i punti critici o poco chiari: obiettivo vago, pubblico, formato di uscita, vincoli, lunghezza, tono, dati mancanti, ambiguità, cose in conflitto.',
    '3. Se ci sono dubbi che cambiano il risultato, fai le domande con lo strumento AskUserQuestion (max 4 domande, ognuna con 2-4 opzioni concrete, la migliore per prima con "(Consigliato)"). Non chiedere ciò che puoi dedurre con buon senso.',
    '4. Con le risposte, scrivi il prompt finale. Struttura chiara: ruolo/contesto, obiettivo, input, vincoli, formato di uscita, criteri di qualità. Niente fronzoli. Stessa lingua del testo originale.',
    '5. Mostra il prompt finale in un unico blocco di codice, pronto da copiare. Sotto, 2-3 righe su cosa hai cambiato e perché.',
    '6. Alla fine chiedi se vuole che tu esegua subito quel prompt. Non eseguirlo senza un sì.',
    '',
    '--- BRAIN DUMP ---',
    dump,
    '--- FINE ---',
  ].join('\n')
}

const NEW_PROJECT = 'nuovo-progetto'
const PROJECTS_ROOT = 'C:\\Users\\Carlo\\Documents\\Claude Projects'

function buildProjectPrompt(idea: string): string {
  return [
    'NUOVO PROGETTO: brain dump + Superpowers.',
    'Sotto c\'è l\'idea del progetto, scritta di getto. NON iniziare a scrivere codice.',
    '',
    'Fase 0 — Cartella del progetto:',
    "a. Scegli un titolo breve e chiaro per il progetto (dall'idea; se non si capisce, chiedilo con AskUserQuestion).",
    `b. Crea la cartella "${PROJECTS_ROOT}\\<Titolo progetto>". Togli i caratteri non validi in Windows (\\ / : * ? " < > |). Se esiste già, non sovrascrivere: chiedi se usarla o scegliere un altro nome.`,
    'c. Sposta la sessione in quella cartella con lo strumento change_directory (percorso assoluto).',
    'd. Da qui in poi TUTTI i file del progetto (brief, design, piani, codice) vanno dentro quella cartella. Niente file fuori.',
    'e. Di\' all\'utente il percorso esatto della cartella creata.',
    '',
    'Fase 1 — Brain dump:',
    '1. Leggi l\'idea. Capisci scopo, utenti, risultato atteso.',
    '2. Trova i punti critici o poco chiari (obiettivo, pubblico, funzioni chiave, stack/tecnologie, vincoli, tempi, cosa è fuori scopo).',
    '3. Fai le domande con lo strumento AskUserQuestion (max 4 per volta, ognuna con 2-4 opzioni concrete, la migliore per prima con "(Consigliato)"). Non chiedere ciò che puoi dedurre.',
    '4. Riscrivi l\'idea come brief di progetto chiaro: obiettivo, utenti, funzioni (MVP vs dopo), vincoli, criteri di successo. Mostralo in un blocco.',
    '',
    'Fase 2 — Superpowers:',
    '5. Invoca lo strumento Skill con "superpowers:brainstorming" e seguilo, partendo dal brief (non ripetere domande già risposte).',
    '6. Quando il design è approvato, invoca "superpowers:writing-plans" per il piano di lavoro. Da lì segui il flusso Superpowers (worktree, TDD, verifica) quando si passa al codice.',
    '',
    '--- IDEA ---',
    idea,
    '--- FINE ---',
  ].join('\n')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: 'Riscrive un prompt fatto male in un prompt perfetto (con domande sui punti poco chiari)',
      argumentHint: '<il tuo prompt grezzo>',
      aliases: ['brain-dump'],
    })
    await $.command.register({
      name: NEW_PROJECT,
      description: 'Avvia un nuovo progetto: cartella in Claude Projects + brain dump dell\'idea + Superpowers',
      argumentHint: '<la tua idea di progetto>',
    })

    return next(e)
  })

  on('command.run', { command: NEW_PROJECT }, async ($, e) => {
    const idea = e.args.trim()
    if (!idea) {
      return {
        text: 'Uso: /nuovo-progetto <descrivi l\'idea come viene, anche disordinata>',
        isTextDisplayOnly: true,
      }
    }
    await $.prompt.submit({ text: buildProjectPrompt(idea), consent: 'Typed /nuovo-progetto' })

    return { text: 'Nuovo progetto: creo la cartella, poi brain dump e Superpowers.', isTextDisplayOnly: true }
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const dump = e.args.trim()
    if (!dump) {
      return {
        text: 'Uso: /braindump <scrivi qui il prompt come viene, anche disordinato>',
        isTextDisplayOnly: true,
      }
    }
    await $.prompt.submit({ text: buildPrompt(dump), consent: 'Typed /braindump' })

    return { text: 'Brain dump preso. Lo analizzo e lo riscrivo.', isTextDisplayOnly: true }
  })
}
