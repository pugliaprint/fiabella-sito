import type { ReactNode } from "react";
import { articlePath, DARK_SLUG, BEDTIME_SLUG } from "./blog-paths";

type Article = {
  slug: string;
  title: string;
  linkTitle?: string;
  metaTitle: string;
  description: string;
  body: ReactNode;
  faq: { question: string; answer: string }[];
  cta: string;
};

export const articles: Article[] = [
  {
    slug: DARK_SLUG,
    title: "Bambino ha paura del buio: cosa dire e fare la sera",
    metaTitle: "Bambino ha paura del buio: cosa dire e fare la sera | Fiabella",
    description: "Tuo figlio ha paura del buio? Frasi pronte da dire la sera, gesti semplici e una routine prevedibile per bambini 3-7 anni, senza minimizzare e senza sensi di colpa.",
    body: (
      <>
        <p>«Mamma, c&apos;è qualcuno nel buio». «Papà, non spegnere, ti prego». Se conosci queste frasi, conosci anche quel momento preciso: sei stanco, la giornata è finita da un pezzo, e proprio ora tuo figlio ti guarda con gli occhi spalancati. Non serve una lezione e non serve trovare le parole perfette. Serve una frase semplice, detta con calma, e una piccola sequenza che si ripete uguale ogni sera.</p>
        <p>La paura del buio, tra i 3 e i 7 anni, è un&apos;esperienza comune per molti bambini: l&apos;immaginazione cresce in fretta, le ombre diventano personaggi e la stanza di giorno, la notte, sembra un&apos;altra stanza. Questo articolo non fa diagnosi e non promette notti perfette. Ti lascia tre cose concrete da usare stasera: una frase pronta da ripetere, un modo per guardare insieme il buio senza ridicolizzarlo e una chiusura breve e prevedibile.</p>
        <h2>La frase pronta da dire stasera</h2>
        <p>Quando tuo figlio dice che ha paura, la prima risposta conta più di qualsiasi spiegazione. Prova con questa, parola per parola, con voce bassa e lenta:</p>
        <blockquote>«Sono qui. Guardiamo insieme le ombre della tua stanza. Io resto finché vuoi.»</blockquote>
        <p>Funziona perché fa tre cose in una volta: conferma la tua presenza, trasforma il buio in qualcosa da osservare insieme invece che da combattere, e toglie l&apos;ansia dell&apos;addio immediato. Non stai promettendo di restare tutta la notte, stai dicendo che in questo momento non è solo.</p>
        <p>Se vuoi una variante più breve per le sere in cui sei già alla porta, usa sempre la stessa: «Sono nella stanza accanto. Se mi chiami, ti sento e vengo». Ripeterla identica, sera dopo sera, è parte del suo effetto: i bambini si rassicurano anche con la prevedibilità delle parole.</p>
        <h2>Cosa evitare di dire (anche se viene spontaneo)</h2>
        <p>Ci sono frasi che diciamo tutti, con le migliori intenzioni, che però lasciano il bambino solo con la sua paura. «Non c&apos;è niente» chiude la conversazione: per lui, in quel momento, qualcosa c&apos;è eccome. «Sei grande ormai» aggiunge vergogna alla paura. «Se non dormi, domani niente cartoni» trasforma la sera in una trattativa proprio quando servirebbe calma.</p>
        <p>Non è una questione di essere genitori perfetti. È che minimizzare spinge spesso il bambino a insistere di più, perché deve convincerti che la paura è vera. Riconoscerla, invece, di solito abbassa il volume: «Lo vedo che sei spaventato. Raccontami cosa vedi». A volte basta nominare l&apos;ombra — il cappotto sulla sedia, la tenda che si muove — perché perda un po&apos; del suo potere.</p>
        <h2>Guardare il buio insieme, di giorno e di sera</h2>
        <p>Un gesto semplice che molte famiglie trovano utile è esplorare la stanza prima che faccia buio, o con una luce soffusa accesa. Fate insieme il giro: «Questo è il tuo armadio, questa è la sedia con i vestiti di domani, questa è la porta». Poi abbassate la luce e guardate come cambiano le stesse cose. Il messaggio, senza bisogno di spiegarlo, è: la stanza è la stessa, cambia solo la luce.</p>
        <p>La sera, se la paura arriva, potete rifare un mini-giro guidato dalla sua voce: è lui a indicare cosa lo spaventa, sei tu a nominarlo con tranquillità. Evita invece di «cacciare i mostri» con grandi gesti o spray magici se tuo figlio non li vive come un gioco: per alcuni bambini è divertente, per altri conferma che qualcosa da cacciare c&apos;era davvero. Osserva la sua reazione e segui quella.</p>
        <p>Anche una piccola luce notturna può far parte dell&apos;accordo, se per la vostra famiglia funziona. Non è una sconfitta e non è un&apos;abitudine da temere a priori: è una scelta pratica. Decidete insieme dove metterla e lasciatela sempre nello stesso posto, così diventa parte del paesaggio familiare e non una concessione strappata ogni sera.</p>
        <h2>Una chiusura breve e sempre uguale</h2>
        <p>Nelle sere di paura, la tentazione è allungare tutto: un&apos;altra storia, un altro bicchiere d&apos;acqua, un altro giro di coccole. È comprensibile, ma una chiusura prevedibile aiuta più di una chiusura lunga. Scegli una sequenza corta — per esempio: pigiama, denti, una storia breve, la frase della buonanotte, luce bassa — e ripetila nello stesso ordine. Se vuoi approfondire come costruire questa sequenza in base all&apos;età, leggi anche la nostra guida alla <a href={articlePath(BEDTIME_SLUG)}>routine della buonanotte per bambini dai 3 ai 7 anni</a>.</p>
        <p>La storia, in particolare, può diventare il segnale di chiusura: sempre breve, possibilmente scelta da lui tra due proposte tue. Le storie in cui un personaggio attraversa una piccola paura e la supera con calma — come un gufetto coraggioso o una stellina da ritrovare — danno al bambino parole e immagini da riusare quando tocca a lui. Non serve commentare la morale: spesso il bambino fa i collegamenti da solo, magari il giorno dopo, a colazione.</p>
        <p>E se chiede «ancora una storia, l&apos;ultima!» per la quarta volta? Decidi prima il limite e dillo all&apos;inizio, con gentilezza: «Stasera leggiamo due storie. Poi la frase della buonanotte e ci salutiamo». Un limite annunciato prima è più facile da accettare di uno imposto a metà, quando siete entrambi stanchi.</p>
        <h2>Quando la paura sembra più grande</h2>
        <p>La maggior parte delle paure del buio, in questa fascia d&apos;età, fa parte della crescita e si ammorbidisce con tempo, routine e rassicurazione. Ci sono però segnali che meritano un confronto con il pediatra o con una figura di fiducia: se la paura è intensa e persistente, se impedisce al bambino di fare cose che prima faceva serenamente, se si accompagna a cambiamenti importanti nel comportamento o se tu, come genitore, ti senti sopraffatto. Chiedere un parere non è esagerare: è il modo più semplice per capire se serve qualcosa in più rispetto a una buona routine serale.</p>
        <p>Intanto, per stasera, tieni a mente l&apos;essenziale: non devi convincerlo che il buio è bello. Devi solo fargli sentire che, anche nel buio, tu ci sei e le cose restano al loro posto.</p>
        <h2>In breve, per stasera</h2>
        <ul>
          <li>Dì la frase pronta: «Sono qui. Guardiamo insieme le ombre della tua stanza. Io resto finché vuoi».</li>
          <li>Non minimizzare: nomina insieme a lui ciò che lo spaventa.</li>
          <li>Tieni la chiusura breve, nello stesso ordine di ieri sera.</li>
          <li>Una storia corta, scelta tra due proposte, come segnale finale.</li>
          <li>Se la paura resta intensa nel tempo, parlane con il pediatra.</li>
        </ul>
      </>
    ),
    faq: [
      {
        question: "A che età i bambini hanno paura del buio?",
        answer: "Per molti bambini la paura del buio compare tra i 3 e i 7 anni, quando l'immaginazione si sviluppa e le ombre vengono interpretate come presenze. Ogni bambino ha i suoi tempi: c'è chi non la prova mai e chi la vive a fasi alterne. Se la paura è intensa, persistente o limita la vita quotidiana, è bene parlarne con il pediatra.",
      },
      {
        question: "Cosa dire a un bambino che ha paura del buio?",
        answer: "Frasi brevi che riconoscono la paura e confermano la tua presenza: «Sono qui. Guardiamo insieme le ombre della tua stanza. Io resto finché vuoi». Evita «non c'è niente» e «sei grande ormai», che tendono a chiudere il dialogo e a farlo insistere di più.",
      },
      {
        question: "La luce notturna aiuta o peggiora?",
        answer: "Dipende dal bambino e dalla famiglia: per molti una piccola luce sempre nello stesso posto rende la stanza più familiare e la sera più serena. Non è una regola valida per tutti; osserva come reagisce tuo figlio e scegli la soluzione più tranquilla per voi.",
      },
      {
        question: "Le fiabe possono aiutare con la paura del buio?",
        answer: "Una storia breve, sempre nella stessa posizione della routine serale, può diventare un segnale di chiusura rassicurante. Le storie con personaggi che affrontano una piccola paura con calma offrono immagini e parole che il bambino può riusare. Non è una garanzia e non sostituisce la tua presenza: è uno strumento in più dentro il rito della sera.",
      },
    ],
    cta: "Se la storia della buonanotte fa parte della vostra routine, Fiabella può essere un piano B per le sere più stanche: fiabe illustrate per bambini dai 3 ai 7 anni da leggere insieme o da registrare con la tua voce, con le registrazioni che restano solo sul tuo dispositivo, e una modalità buonanotte che oscura lo schermo mentre ascoltate. Non sostituisce il libro né te: è un modo per tenere il rito anche quando sei scarico. Fiabella si scarica gratis, alcuni contenuti sono gratuiti e il resto è Premium.",
  },
  {
    slug: BEDTIME_SLUG,
    title: "Routine della buonanotte 3-7 anni: una sequenza semplice che regge anche nelle sere storte",
    linkTitle: "Routine della buonanotte per bambini dai 3 ai 7 anni",
    metaTitle: "Routine della buonanotte 3-7 anni: una sequenza semplice | Fiabella",
    description: "Come costruire una routine della buonanotte per bambini 3-7 anni: sequenza breve e prevedibile, frase pronta, storia di chiusura e idee per le sere storte.",
    body: (
      <>
        <p>Ci sono sere in cui la buonanotte scivola via in venti minuti e sere in cui, alle nove passate, siete ancora al terzo bicchiere d&apos;acqua e alla quarta «ultima storia». Se ti riconosci, non ti manca la disciplina: probabilmente ti manca una sequenza abbastanza semplice da reggere anche quando sei stanco. Una buona routine della buonanotte per bambini dai 3 ai 7 anni non è lunga né perfetta. È prevedibile: tuo figlio sa cosa viene dopo, tu sai dove finisce.</p>
        <p>In questa guida trovi una sequenza in cinque passi, una frase pronta da ripetere ogni sera e qualche idea onesta per le sere in cui salta tutto. Niente promesse sul sonno e niente sensi di colpa: solo un rito insieme, alla portata di una famiglia vera.</p>
        <h2>Perché la prevedibilità aiuta (più della perfezione)</h2>
        <p>I bambini piccoli non leggono l&apos;orologio: leggono le sequenze. «Dopo il pigiama vengono i denti, dopo i denti la storia, dopo la storia la frase della buonanotte» è una mappa che possono seguire da soli, e una mappa nota rende il passaggio dal giorno alla notte meno brusco. Non serve che ogni sera sia identica al minuto: serve che l&apos;ordine resti riconoscibile.</p>
        <p>Questo vale anche per te. Una routine corta e sempre uguale toglie decisioni proprio nel momento in cui ne hai meno energie: non devi negoziare ogni passaggio, perché il passaggio successivo lo conoscete entrambi. E quando una sera salta — un rientro tardi, ospiti, una giornata storta — non ricominci da zero: riprendi la sequenza il giorno dopo, senza drammi.</p>
        <h2>La sequenza in cinque passi</h2>
        <p>Ecco una base da adattare alla vostra casa. L&apos;ordine conta più dei singoli ingredienti: scegli i tuoi e poi proteggili.</p>
        <ol>
          <li><strong>Un segnale di inizio.</strong> Qualcosa che dica «la sera comincia»: abbassare le luci in soggiorno, chiudere le tende, mettere via i giochi in una scatola. Bastano due minuti, ma ripetuti ogni sera diventano il primo anello della catena.</li>
          <li><strong>Bagno e pigiama.</strong> Il bagno non deve esserci ogni sera, se per voi non funziona: anche solo lavarsi mani e viso e infilare il pigiama può fare da passaggio. L&apos;importante è che il cambio d&apos;abito segni il cambio di ritmo.</li>
          <li><strong>Denti e bisogni.</strong> Denti, pipì, bicchiere d&apos;acqua già pronto sul comodino: anticipare le richieste classiche dentro la routine evita che diventino il modo per allungare la serata dopo la storia.</li>
          <li><strong>Una storia breve, scelta tra due.</strong> La storia è il cuore del rito: un momento insieme, a luce bassa, con la tua voce. Offri due proposte e lascia scegliere a lui: la scelta è sua, il perimetro è tuo. Decidi prima quante storie — una o due — e dillo all&apos;inizio: «Stasera due storie, poi la frase della buonanotte». Un limite annunciato prima è più facile da accettare di uno imposto a metà.</li>
          <li>
            <strong>La frase di chiusura, sempre la stessa.</strong> Chiudi con le stesse parole, ogni sera, con voce calma. Per esempio:
            <blockquote>«La giornata è finita, la storia è finita. Io sono qui vicino. Buonanotte, amore.»</blockquote>
            <p>Poi luce bassa o spenta, secondo le vostre abitudini, e saluto breve. Se torna a chiamarti, rispondi con la stessa frase, senza aggiungere nuovi capitoli: la ripetizione è il messaggio.</p>
          </li>
        </ol>
        <h2>Adattare la routine all&apos;età: 3-4 anni e 5-7 anni</h2>
        <p>A 3-4 anni la routine funziona meglio se è corta e molto concreta: pochi passi, sempre gli stessi, possibilmente raccontati con immagini o con una piccola sequenza disegnata insieme e appesa in camera. Le storie brevi, con personaggi che vivono emozioni riconoscibili — la pazienza, la condivisione, un piccolo coraggio — danno parole a quello che il bambino prova durante il giorno. A questa età è normale che la separazione serale pesi di più: la frase di chiusura e la promessa mantenuta di tornare a controllare («tra poco passo a darti un bacio») contano moltissimo, a patto di mantenerla davvero.</p>
        <p>A 5-7 anni puoi allungare un po&apos; la parte della storia e dare più autonomia: scegliere il libro, preparare i vestiti di domani, raccontarti la cosa più bella e quella più difficile della giornata. Molti bambini di questa età amano le storie a puntate o i classici letti un pezzo alla volta. Anche le domande esistenziali arrivano volentieri proprio a luci spente: accoglile, rispondi in breve e rimanda il resto a domani, con affetto: «È una bella domanda. Domani a colazione me la racconti tutta».</p>
        <h2>«Ancora una storia, l&apos;ultima!»: gestire la trattativa</h2>
        <p>È la frase più prevedibile della serata, e in fondo è un complimento: quel momento insieme gli piace così tanto da volerlo allungare. Il problema nasce quando ogni sera il limite si sposta, perché allora vale la pena trattare sempre. Tre mosse gentili aiutano più di mille discussioni.</p>
        <p>La prima: annuncia il numero di storie prima di iniziare, non quando sei già stanco. La seconda: rendi la scelta parte del rito — «stasera scegli tu la prima, io la seconda» — così il suo bisogno di decidere trova spazio dentro il perimetro. La terza: chiudi sempre con la stessa frase, anche se ha protestato. Protestare un po&apos; non significa che la routine non funziona: significa che sta verificando se il confine tiene. Se tiene, con calma e senza rabbia, di solito la trattativa si accorcia nel tempo.</p>
        <h2>Le sere storte: il piano B anti-colpa</h2>
        <p>Turni di lavoro, rientri tardi, un genitore assente, l&apos;altro distrutto: la routine perfetta non sopravvive alla vita vera, ed è normale. Per queste sere serve un piano B dichiarato, non un fallimento silenzioso. Una versione corta della sequenza — pigiama, denti, una storia brevissima, frase di chiusura — mantiene il filo anche in dieci minuti.</p>
        <p>E quando proprio non riesci a esserci, la tua voce può restare: registrare insieme, in un momento tranquillo, la sua storia preferita letta da te, per riascoltarla le sere successive sul dispositivo di casa, è un modo concreto per tenere il rito anche in tua assenza. Vale lo stesso per i nonni: si registra quando ci si vede, e la voce resta lì, pronta per le sere in cui mancano. Se invece la paura del buio è il nodo della serata, trovi frasi e gesti dedicati nella nostra guida su <a href={articlePath(DARK_SLUG)}>cosa dire quando un bambino ha paura del buio</a>.</p>
        <p>Un&apos;ultima cosa, detta chiaramente: ci saranno sere in cui finirà nel lettone, sere in cui salterete la storia, sere in cui ti addormenterai prima tu. Non hai rovinato niente. La routine è una direzione, non un esame: conta la media delle sere, non la singola serata.</p>
        <h2>In breve, per stasera</h2>
        <ul>
          <li>Cinque passi, sempre nello stesso ordine: segnale, pigiama, denti, storia, frase di chiusura.</li>
          <li>Due proposte di storia, scelta sua; numero annunciato prima.</li>
          <li>Frase finale identica ogni sera: «La giornata è finita, la storia è finita. Io sono qui vicino. Buonanotte, amore».</li>
          <li>Sere storte: versione corta dichiarata, senza sensi di colpa.</li>
          <li>Se salta una sera, domani si riprende la sequenza.</li>
        </ul>
      </>
    ),
    faq: [
      {
        question: "Quanto deve durare la routine della buonanotte?",
        answer: "Non esiste una durata giusta per tutti: per molti bambini dai 3 ai 7 anni una sequenza di circa 20-40 minuti, dal segnale di inizio alla frase di chiusura, è sostenibile per la famiglia. Conta più la prevedibilità dell'ordine che la lunghezza: meglio corta e ripetibile che lunga e impossibile nelle sere stanche.",
      },
      {
        question: "A che ora iniziare la routine serale?",
        answer: "Dipende dai ritmi della vostra famiglia, dalla sveglia del mattino e dall'età del bambino. Scegli un orario che riesci a mantenere con regolarità nei giorni feriali e parti a ritroso: se la frase di chiusura è alle 20:30 e la sequenza dura mezz'ora, il segnale di inizio è alle 20:00. Se hai dubbi su orari e quantità di sonno adatte a tuo figlio, il riferimento giusto è il pediatra.",
      },
      {
        question: "Cosa fare se chiede sempre un'altra storia?",
        answer: "Annuncia prima quante storie leggerete, offri una scelta tra due proposte e chiudi sempre con la stessa frase. La protesta iniziale è normale: un confine calmo e costante, senza rabbia, tende a rendere la trattativa più breve nel tempo.",
      },
      {
        question: "La routine deve essere uguale anche nel weekend?",
        answer: "Non necessariamente identica negli orari, ma mantenere lo stesso ordine dei passi aiuta il bambino a riconoscere il rito anche quando la giornata è diversa. Se il weekend sposta tutto più tardi, la sequenza può restare la stessa: è lei la mappa, non l'orologio.",
      },
    ],
    cta: "Se la storia serale è il cuore della vostra routine, Fiabella può darti una mano nelle sere in cui sei scarico: fiabe illustrate per bambini dai 3 ai 7 anni da leggere insieme o registrare con la tua voce — le registrazioni restano solo sul tuo dispositivo — con una modalità buonanotte che oscura lo schermo mentre ascoltate. Non sostituisce il libro né la tua presenza: è un piano B per tenere il rito anche nelle sere storte. Fiabella si scarica gratis, alcuni contenuti sono gratuiti e il resto è Premium.",
  },
];
