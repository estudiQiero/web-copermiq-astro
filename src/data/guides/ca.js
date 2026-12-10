// Guies de Copermiq (català) — 2026-12-09. Mateix ordre i mateixa `key` que
// a es.js: si canvies una guia, canvia l'altra. Les dades i els terminis
// surten de les mateixes fonts oficials (vegeu els comentaris d'es.js).
// No dir aquí que Copermiq «compleix Verifactu».

export const guidesCa = [
  {
    key: 'factura',
    slug: 'com-fer-una-factura-autonom',
    title: 'Com fer una factura sent autònom: dades obligatòries i exemple',
    description:
      'Quines dades ha de dur una factura d\'autònom, com numerar-la, quan n\'hi ha prou amb una factura simplificada i un exemple complet amb IVA, pas a pas.',
    short: 'Com fer una factura sent autònom',
    lede:
      'Les dades que ha de dur una factura, com numerar-la i quan pots emetre\'n una de simplificada. Amb un exemple que pots copiar.',
    cta: {
      title: 'Que la factura surti bé a la primera',
      text: 'Copermiq numera les teves factures de manera correlativa, calcula l\'IVA i la retenció per tu, i un cop emesa una factura real ja no es pot modificar. Prova-ho sense compromís amb dades fictícies.',
    },
    sources: [
      {
        label: 'AEAT, Manual pràctic d\'IVA 2025: contingut de les factures ordinàries (en castellà)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2025/capitulo-10-obligac-formales-suj-registro/obligaciones-materia-facturacion/contenido-general-facturas-ordinarias.html',
      },
      {
        label: 'Reglament de facturació (Reial decret 1619/2012, en castellà)',
        url: 'https://www.hacienda.gob.es/DocLeyes/onlinelt/c01.07.01.2012.11.30.rd.1619.facturacion_te_32776.htm',
      },
    ],
    blocks: [
      { type: 'p', html: 'Com a autònom, la factura és el document amb què justifiques el que cobres i amb què el teu client justifica el que paga. En general has d\'emetre\'n una per cada servei o venda de la teva activitat, i és imprescindible quan el teu client és una altra empresa o professional. Si el teu cas té alguna particularitat, consulta-ho amb el teu gestor.' },

      { type: 'h2', id: 'dades-obligatories', text: 'Dades que ha de dur una factura' },
      { type: 'p', html: 'Segons l\'Agència Tributària, una factura ordinària ha d\'incloure, com a mínim:' },
      {
        type: 'ul',
        items: [
          '<strong>Número i, si escau, sèrie.</strong> La numeració és correlativa dins de cada sèrie.',
          '<strong>Data d\'expedició.</strong>',
          '<strong>Nom i cognoms o raó social</strong> de qui emet la factura i de qui la rep.',
          '<strong>NIF de l\'emissor</strong> (el teu). El del client també és obligatori quan és una empresa o un professional.',
          '<strong>Domicili fiscal</strong> de l\'emissor i del client. El del client no és obligatori si és un particular que no actua com a empresari o professional.',
          '<strong>Descripció del que factures</strong>, amb el preu unitari sense IVA i els descomptes que no estiguin ja inclosos en aquest preu.',
          '<strong>Tipus d\'IVA</strong> aplicat i <strong>quota d\'IVA</strong> repercutida, escrita per separat.',
          '<strong>Data de l\'operació</strong>, si és diferent de la data d\'expedició.',
          'Si l\'operació està exempta d\'IVA, la <strong>menció de l\'exempció</strong>.',
        ],
      },
      { type: 'p', html: 'Hi ha mencions especials per a casos concrets, com la inversió del subjecte passiu, el règim especial del criteri de caixa o la facturació pel destinatari. Si et trobes en algun, pregunta al teu gestor quina frase hi ha d\'aparèixer.' },

      { type: 'h2', id: 'numeracio', text: 'Numeració i sèries' },
      { type: 'p', html: 'Cada sèrie té la seva pròpia numeració correlativa: 1, 2, 3… sense salts. Molts autònoms fan servir una sèrie per any (2026-001, 2026-002…) perquè es vegi d\'un cop d\'ull a quin exercici pertany cada factura. Les factures rectificatives, les que corregeixen una d\'anterior, han d\'anar en una sèrie específica.' },

      { type: 'h2', id: 'exemple', text: 'Exemple de factura amb IVA' },
      { type: 'p', html: 'Amb dades inventades, així quedaria una factura d\'un servei amb IVA general del 21 %:' },
      {
        type: 'example',
        title: 'Factura núm. 2026-014',
        rows: [
          ['Data d\'expedició', '15/12/2026'],
          ['Data de l\'operació', '30/11/2026'],
          ['Emissora', 'Marta Exemple Ruiz · NIF 00000000T · C/ Exemple, 1, 08000 Barcelona'],
          ['Client', 'Estudi Mostra, S.L. · NIF B00000000 · Av. de la Mostra, 5, 46000 València'],
          ['Descripció', 'Disseny d\'identitat visual: 30 hores × 40,00 €'],
          ['Base imposable', '1.200,00 €'],
          ['IVA 21 %', '252,00 €'],
          ['Total', '1.452,00 €'],
        ],
      },
      { type: 'note', html: 'Si fossis un professional que factura a una altra empresa o professional, normalment hauries d\'aplicar a més una <strong>retenció d\'IRPF</strong>, que es resta del total. El percentatge depèn del teu cas: confirma-ho amb el teu gestor.' },

      { type: 'figure', name: "editar-factura", alt: "Pantalla de Copermiq per editar una factura: línies amb preu, IVA i IRPF, notes i resum amb el total.", caption: "Així queda una factura a Copermiq: cada línia amb el seu IVA i la seva retenció, i el resum amb la base, l'IVA, l'IRPF i el total ja calculats. Captura real de l'app (en castellà), amb un compte d'exemple i dades fictícies." },

      { type: 'h2', id: 'simplificada', text: 'Quan n\'hi ha prou amb una factura simplificada' },
      { type: 'p', html: 'La factura simplificada (el «tiquet amb NIF») du menys dades i es pot emetre quan l\'import no supera els <strong>400 euros, IVA inclòs</strong>. El límit puja fins als <strong>3.000 euros, IVA inclòs</strong>, en activitats com la venda al detall, l\'hostaleria, el transport de persones, la perruqueria o els aparcaments i peatges. Tampoc es pot fer servir en tots els casos (per exemple, en lliuraments intracomunitaris). Si el teu client és una empresa i la necessita completa, has d\'emetre-la completa.' },

      { type: 'h2', id: 'termini', text: 'Quan s\'ha d\'emetre' },
      { type: 'p', html: 'La regla general és expedir la factura en el moment de fer l\'operació. Si el teu client és empresari o professional, el termini s\'amplia fins al dia 16 del mes següent al de l\'operació.' },

      { type: 'h2', id: 'conservar', text: 'Quant de temps s\'han de conservar' },
      { type: 'p', html: 'Has de guardar una còpia de les factures que emets i de les que reps, ordenades i sense alterar. El termini de referència és el de prescripció tributària, de 4 anys, tot i que altres normes, com el Codi de Comerç, demanen conservar la documentació més temps. Pregunta al teu gestor quin et convé.' },

      { type: 'h2', id: 'errors', text: 'Errors freqüents' },
      {
        type: 'ul',
        items: [
          'Saltar-se un número de la sèrie o repetir-lo.',
          'Canviar una factura ja enviada en lloc d\'emetre\'n una de rectificativa.',
          'Oblidar la data de l\'operació quan és diferent de la d\'expedició.',
          'No separar la quota d\'IVA, o no deixar clar si el preu du l\'IVA inclòs.',
          'Posar el NIF o el domicili del client incomplets.',
        ],
      },
      { type: 'p', html: 'Si després vols saber què has de presentar cada trimestre amb les teves factures, continua amb la guia dels <a href="/ca/guies/models-303-i-130-autonoms">models 303 i 130</a>.' },
    ],
  },

  {
    key: 'modelos',
    slug: 'models-303-i-130-autonoms',
    title: 'Model 303 i model 130: què són i quan es presenten',
    description:
      'Què és el model 303 (IVA) i el model 130 (IRPF), qui ha de presentar-los, quan, com es calculen amb un exemple i quines dades necessita la teva gestoria.',
    short: 'Models 303 i 130',
    lede:
      'Els dos impostos trimestrals de la majoria d\'autònoms: què són, com es calcula cadascun, amb un exemple, i quan toca presentar-los.',
    cta: {
      title: 'Els teus números del trimestre, ja calculats',
      text: 'Copermiq prepara les xifres del trimestre a les caselles de cada model perquè les revisis o les passis al teu gestor. No presenta res per tu: això ho continues fent tu o la teva gestoria.',
    },
    sources: [
      {
        label: 'AEAT, Model 130: instruccions (en castellà)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/impuestos-tasas/impuesto-sobre-renta-personas-fisicas/modelo-130-irpf______esionales-estimacion-directa-fraccionado_/instrucciones.html',
      },
      {
        label: 'AEAT, Calendari del contribuent 2026: terminis de presentació i domiciliació (en castellà)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2026/plazos-presentacion-autoliquidaciones-domiciliacion-bancaria.html',
      },
      {
        label: 'AEAT, Activitats econòmiques: pagaments fraccionats (en castellà)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/folleto-actividades-economicas/3-impuesto-sobre-renta-personas-fisicas/3_7-pagos-fraccionados.html',
      },
    ],
    blocks: [
      { type: 'p', html: 'Si ets autònom amb IVA general i tributes en estimació directa, cada trimestre tens dues cites amb Hisenda: el <strong>model 303</strong>, que tracta de l\'IVA, i el <strong>model 130</strong>, que tracta de l\'IRPF. No són impostos nous: són pagaments a compte que després s\'ajusten en les teves declaracions anuals.' },

      { type: 'h2', id: 'model-303', text: 'Model 303: l\'IVA del trimestre' },
      { type: 'p', html: 'El model 303 és l\'autoliquidació trimestral de l\'IVA. En essència, compara l\'IVA que has cobrat als teus clients (<em>IVA repercutit</em>) amb el que has pagat en les teves despeses deduïbles (<em>IVA suportat</em>). Si el primer és més gran, ingresses la diferència; si el segon és més gran, el resultat surt a compensar o a retornar, segons el cas.' },

      { type: 'h2', id: 'model-130', text: 'Model 130: el pagament a compte de l\'IRPF' },
      { type: 'p', html: 'El model 130 és el pagament fraccionat de l\'IRPF per a autònoms en estimació directa, normal o simplificada. Es calcula amb el rendiment acumulat <strong>des de l\'1 de gener</strong> fins al final del trimestre:' },
      {
        type: 'ol',
        items: [
          'Ingressos íntegres menys despeses deduïbles (incloses amortitzacions) = <strong>rendiment net</strong>.',
          'El <strong>20 %</strong> del rendiment net, si és positiu.',
          'A aquest 20 % se li resten els pagaments dels trimestres anteriors de l\'any i les retencions que t\'hagin practicat els teus clients.',
        ],
      },
      { type: 'p', html: 'Si el resultat surt positiu, l\'ingresses. Si surt negatiu al primer, segon o tercer trimestre, marques «a deduir» i es descompta dels pagaments següents del mateix any. Si surt zero, o negatiu al quart trimestre, es presenta com a «negativa».' },

      { type: 'h2', id: 'exemple', text: 'Exemple amb números' },
      { type: 'p', html: 'Una autònoma, sense retencions, amb aquestes dades al primer trimestre: 6.000 € d\'ingressos i 1.500 € de despeses (sense comptar l\'IVA), amb IVA al 21 % a les factures que emet i a les despeses.' },
      {
        type: 'table',
        head: ['', 'Càlcul', 'Resultat'],
        rows: [
          ['<strong>Model 303</strong>', 'IVA repercutit (21 % de 6.000 €) menys IVA suportat (21 % de 1.500 €)', '1.260 € − 315 € = <strong>945 € a ingressar</strong>'],
          ['<strong>Model 130</strong> (1T)', '20 % de (6.000 € − 1.500 €)', '20 % de 4.500 € = <strong>900 € a ingressar</strong>'],
        ],
      },
      { type: 'p', html: 'Al segon trimestre, amb 12.000 € d\'ingressos i 3.600 € de despeses acumulats des de gener, el model 130 seria el 20 % de 8.400 €, és a dir, 1.680 €, menys els 900 € ja pagats al primer trimestre: <strong>780 € a ingressar</strong>.' },

      { type: 'figure', name: "fiscales", alt: "Pantalla de Copermiq amb el model 303 d'un trimestre convertit a les caselles oficials de l'AEAT.", caption: "El model 303 d'un trimestre a Copermiq, amb les dades que has anat introduint traduïdes a les caselles oficials. Captura real de l'app (en castellà), amb un compte d'exemple i dades fictícies." },

      { type: 'h2', id: 'qui', text: 'Qui no ha de presentar el 130' },
      {
        type: 'ul',
        items: [
          'Els professionals les factures dels quals de l\'any anterior van dur retenció d\'IRPF en almenys el <strong>70 %</strong> dels seus ingressos no presenten el model 130 (a l\'inici d\'activitat es mira el percentatge del trimestre).',
          'Si estàs en <strong>mòduls</strong> (estimació objectiva), el pagament a compte de l\'IRPF es fa amb el model 131, no amb el 130.',
        ],
      },
      { type: 'p', html: 'A més, hi ha una minoració d\'entre 25 i 100 euros per trimestre si els teus rendiments nets de l\'any anterior van ser de 12.000 euros o menys, i una deducció per habitatge habitual en casos concrets. Si creus que et pot afectar, el teu gestor ho confirmarà.' },

      { type: 'h2', id: 'terminis', text: 'Terminis de presentació' },
      {
        type: 'table',
        head: ['Trimestre', 'Termini de presentació'],
        rows: [
          ['1T (gener a març)', 'De l\'1 al 20 d\'abril'],
          ['2T (abril a juny)', 'De l\'1 al 20 de juliol'],
          ['3T (juliol a setembre)', 'De l\'1 al 20 d\'octubre'],
          ['4T (octubre a desembre)', 'De l\'1 al 30 de gener de l\'any següent'],
        ],
      },
      { type: 'p', html: 'Quan l\'últim dia cau en dissabte o en un dia inhàbil, el termini acaba el primer dia hàbil següent. Si domicilies el pagament, el termini és més curt. Tens totes les dates a la guia del <a href="/ca/guies/calendari-fiscal-trimestral-autonom">calendari fiscal trimestral</a>.' },

      { type: 'h2', id: 'gestoria', text: 'Quines dades necessita la teva gestoria' },
      {
        type: 'ul',
        items: [
          'Les factures emeses del trimestre, amb les seves bases, IVA i retencions.',
          'Les factures de despeses, amb el seu justificant, i l\'IVA suportat de cadascuna.',
          'Els pagaments a compte i els models dels trimestres anteriors de l\'any.',
          'Qualsevol operació fora del que és habitual: compres d\'immobilitzat, factures rectificatives o cobraments pendents.',
        ],
      },
      { type: 'p', html: 'Com més ordenat ho tinguis abans de l\'1 del termini, menys presses. I si no saps quines despeses compten, la guia de <a href="/ca/guies/despeses-deduibles-autonom">despeses deduïbles</a> t\'ajuda.' },
    ],
  },

  {
    key: 'gastos',
    slug: 'despeses-deduibles-autonom',
    title: 'Despeses deduïbles d\'un autònom: què pots desgravar i què guardar',
    description:
      'Quines despeses pot deduir-se un autònom en estimació directa: requisits, exemples, subministraments de l\'habitatge (regla del 30 %), manutenció i despeses de difícil justificació.',
    short: 'Despeses deduïbles de l\'autònom',
    lede:
      'Quines despeses pots restar dels teus ingressos, què cal complir perquè Hisenda les accepti i quins documents convé guardar.',
    cta: {
      title: 'Cada despesa, amb el seu IVA i al seu lloc',
      text: 'A Copermiq registres les teves despeses amb el seu IVA i les tens juntes perquè cada trimestre surtin els números calculats. Prova-ho sense compromís amb dades fictícies.',
    },
    sources: [
      {
        label: 'AEAT, Manual pràctic de Renda 2025: rendiments d\'activitats econòmiques en estimació directa (en castellà)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c07-rendimientos-actividades-economicas-estimacion-directa/cuadro-resumen.html',
      },
      {
        label: 'AEAT, Novetats de la Llei 6/2017 (subministraments i manutenció, en castellà)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/irpf/novedades-impuesto/novedades-normativa/principales-novedades-tributarias-introducidas-ley-6_2017.html',
      },
    ],
    blocks: [
      { type: 'p', html: 'Una despesa deduïble és la que restes dels teus ingressos per calcular el teu rendiment net, que és sobre el que pagues l\'IRPF. Com més despeses reals i ben justificades tinguis, menys rendiment net surt. Però Hisenda només les accepta si compleixen unes condicions.' },

      { type: 'h2', id: 'requisits', text: 'Condicions generals' },
      { type: 'p', html: 'Com a regla general, perquè una despesa sigui deduïble ha de complir tres coses:' },
      {
        type: 'ul',
        items: [
          '<strong>Estar vinculada a la teva activitat.</strong> És una despesa que fas per poder treballar, no una de personal.',
          '<strong>Estar justificada</strong>, normalment amb una factura a nom teu i amb el teu NIF.',
          '<strong>Estar registrada</strong> als teus llibres de despeses de l\'exercici.',
        ],
      },
      { type: 'p', html: 'Per deduir a més l\'IVA d\'aquesta despesa al model 303 necessites una factura completa a nom teu.' },

      { type: 'h2', id: 'habituals', text: 'Despeses que solen ser deduïbles' },
      {
        type: 'ul',
        items: [
          'Lloguer del local o l\'oficina i despeses de comunitat.',
          'Material, eines i equips per a la teva feina.',
          'Programes informàtics i subscripcions que fas servir en la teva activitat.',
          'Formació relacionada amb la teva activitat.',
          'Publicitat i màrqueting.',
          'Serveis d\'assessoria o gestoria.',
          'Assegurances vinculades a l\'activitat.',
          'Les cotitzacions del mateix autònom a la Seguretat Social.',
        ],
      },
      { type: 'p', html: 'La llista no és tancada ni val per a tothom: depèn de la teva activitat. Si dubtes d\'una despesa concreta, abans de deduir-la, pregunta al teu gestor.' },

      { type: 'h2', id: 'habitatge', text: 'Subministraments de l\'habitatge on treballes' },
      { type: 'p', html: 'Si treballes des de casa, pots deduir part de l\'aigua, el gas, l\'electricitat, el telèfon i internet. La regla és multiplicar el <strong>30 %</strong> per la proporció de metres quadrats de l\'habitatge que dediques a l\'activitat, tret que provis un percentatge més gran o més petit.' },
      {
        type: 'example',
        title: 'Exemple',
        rows: [
          ['Habitatge', '100 m²'],
          ['Espai dedicat a l\'activitat', '40 m² (el 40 %)'],
          ['Subministraments de l\'any', '5.000 €'],
          ['Percentatge deduïble', '30 % × 40 % = 12 %'],
          ['Import deduïble', '600 €'],
        ],
      },

      { type: 'h2', id: 'manutencio', text: 'Despeses de manutenció' },
      { type: 'p', html: 'Els àpats del mateix autònom es poden deduir, amb límits diaris fixats per reglament, si compleixen tot això: són despeses teves, es fan en el desenvolupament de l\'activitat, es produeixen en establiments de restauració i hostaleria i es paguen amb <strong>algun mitjà electrònic de pagament</strong> (targeta, bizum, transferència…). Consulta amb el teu gestor els imports vigents.' },

      { type: 'h2', id: 'dificil', text: 'Despeses de difícil justificació' },
      { type: 'p', html: 'Si estàs en <strong>estimació directa simplificada</strong>, pots aplicar a més una quantitat per despeses de difícil justificació: el <strong>5 %</strong> de la diferència positiva entre ingressos i despeses, amb un màxim de <strong>2.000 euros</strong> a l\'any. A l\'estimació directa normal no existeix.' },
      { type: 'p', html: 'Per exemple, si els teus ingressos menys les teves despeses sumen 20.000 euros, pots sumar 1.000 euros més de despeses deduïbles (el 5 %).' },

      { type: 'h2', id: 'vehicle', text: 'El cotxe i altres casos delicats' },
      { type: 'p', html: 'Els vehicles, els mòbils d\'ús mixt i els dinars amb clients són les despeses que més preguntes generen. Com a regla, Hisenda és més estricta com més s\'assembla una despesa a una de personal: per exemple, el vehicle només sol ser deduïble si es fa servir exclusivament en l\'activitat, amb excepcions. Si tens un d\'aquests casos, consulta-ho abans amb el teu gestor.' },

      { type: 'h2', id: 'guardar', text: 'Què cal guardar' },
      {
        type: 'ul',
        items: [
          'La factura de cada despesa, completa i a nom teu.',
          'El justificant de pagament, sobretot en les despeses en què el mitjà de pagament importa.',
          'Tot ordenat per trimestre i sense alterar. Pensa a conservar-ho, com a mínim, els 4 anys de prescripció tributària.',
        ],
      },
      { type: 'figure', name: "editar-gasto", alt: "Pantalla de Copermiq per editar una despesa amb la factura del proveïdor adjunta, la base, l'IVA i el percentatge deduïble.", caption: "Una despesa a Copermiq amb la seva factura adjunta, l'IVA i el percentatge deduïble, perquè ho tinguis tot junt quan arribi el trimestre. Captura real de l'app (en castellà), amb un compte d'exemple i dades fictícies." },

      { type: 'p', html: 'Amb les despeses al dia, el càlcul del trimestre es fa sol: ho veuràs a la guia dels <a href="/ca/guies/models-303-i-130-autonoms">models 303 i 130</a>.' },
    ],
  },

  {
    key: 'calendario',
    slug: 'calendari-fiscal-trimestral-autonom',
    title: 'Calendari fiscal trimestral de l\'autònom: dates dels models 303, 130, 111 i 115',
    description:
      'Dates de presentació i domiciliació dels models trimestrals de l\'autònom (303, 130, 111 i 115), què passa si el termini cau en cap de setmana i una rutina per no oblidar-les.',
    short: 'Calendari fiscal trimestral',
    lede:
      'Les dates de cada trimestre en una sola taula, amb l\'excepció de gener que més s\'oblida i què fer si el termini cau en cap de setmana.',
    cta: {
      title: 'Que no se t\'escapi cap data',
      text: 'El pla Pro de Copermiq t\'avisa de les dates fiscals i té un calendari fiscal visual amb l\'any complet. Comença amb la versió LT, sense compromís.',
    },
    sources: [
      {
        label: 'AEAT, Calendari del contribuent 2026: terminis de presentació i domiciliació (en castellà)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2026/plazos-presentacion-autoliquidaciones-domiciliacion-bancaria.html',
      },
      {
        label: 'AEAT, Model 130: instruccions (en castellà)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/impuestos-tasas/impuesto-sobre-renta-personas-fisicas/modelo-130-irpf______esionales-estimacion-directa-fraccionado_/instrucciones.html',
      },
    ],
    blocks: [
      { type: 'p', html: 'Els terminis dels models trimestrals segueixen el mateix patró cada any. Aquesta taula recull les dates del calendari oficial de l\'Agència Tributària de 2026, que es repeteixen en l\'essencial els anys següents; abans de cada trimestre, confirma les dates exactes al calendari del contribuent de l\'AEAT.' },

      { type: 'h2', id: 'taula', text: 'Dates de presentació' },
      {
        type: 'table',
        head: ['Trimestre', 'Models 303 (IVA) i 130 (IRPF)', 'Models 111 i 115 (retencions)'],
        rows: [
          ['1T (gener a març)', 'De l\'1 al 20 d\'abril', 'De l\'1 al 20 d\'abril'],
          ['2T (abril a juny)', 'De l\'1 al 20 de juliol', 'De l\'1 al 20 de juliol'],
          ['3T (juliol a setembre)', 'De l\'1 al 20 d\'octubre', 'De l\'1 al 20 d\'octubre'],
          ['4T (octubre a desembre)', '<strong>De l\'1 al 30 de gener</strong>', 'De l\'1 al 20 de gener'],
        ],
      },
      { type: 'note', html: '<strong>L\'excepció de gener.</strong> Al quart trimestre, els models 303 i 130 tenen deu dies més de termini (fins al 30 de gener) que els de retencions, 111 i 115 (fins al 20 de gener). És la data que més es confon.' },

      { type: 'figure', name: "calendario", alt: "Calendari fiscal de Copermiq amb les dates dels models 303, 130 i 390 i el magatzem de documents fiscals.", caption: "El calendari fiscal de Copermiq, amb la propera data de cada model i el magatzem on guardar els documents que et passa el teu gestor. Captura real de l'app (en castellà), amb un compte d'exemple i dades fictícies." },

      { type: 'h2', id: 'domiciliacio', text: 'Si domicilies el pagament' },
      { type: 'p', html: 'Si pagues amb domiciliació bancària, el termini és més curt: el 2026 va arribar fins al dia 15 d\'abril, juliol i octubre, i fins al 27 de gener per al quart trimestre de l\'any anterior en els models 303 i 130. Si vols domiciliar, mira cada any la data exacta al calendari de l\'AEAT.' },

      { type: 'h2', id: 'cap-de-setmana', text: 'Què passa si l\'últim dia cau en cap de setmana' },
      { type: 'p', html: 'Quan el venciment coincideix amb dissabte, diumenge o un dia inhàbil, el termini acaba el primer dia hàbil següent. No cal avançar-se, però tampoc convé apurar: la presentació i el pagament són més fàcils quan encara hi ha marge.' },

      { type: 'h2', id: 'quin-model', text: 'Quin model és cadascun' },
      {
        type: 'ul',
        items: [
          '<strong>Model 303:</strong> l\'IVA del trimestre.',
          '<strong>Model 130:</strong> pagament a compte de l\'IRPF en estimació directa (el 131 és l\'equivalent en mòduls).',
          '<strong>Model 111:</strong> retencions de rendiments del treball i de professionals, si pagues nòmines o factures amb retenció.',
          '<strong>Model 115:</strong> retencions de lloguers, si pagues el lloguer d\'un local amb retenció.',
        ],
      },
      { type: 'p', html: 'No tots els autònoms els presenten tots: cadascun depèn de la teva activitat. Els detalls dels dos més habituals són a la guia dels <a href="/ca/guies/models-303-i-130-autonoms">models 303 i 130</a>.' },
      { type: 'p', html: 'A més dels trimestrals hi ha declaracions anuals, com el resum anual de l\'IVA, el model 347 o la Renda, cadascuna amb el seu propi calendari.' },

      { type: 'h2', id: 'rutina', text: 'Una rutina per no oblidar-ho' },
      {
        type: 'ol',
        items: [
          'A l\'última setmana del trimestre, revisa que totes les factures emeses i totes les despeses estiguin registrades.',
          'Els primers dies del trimestre següent, comprova els números de l\'IVA i de l\'IRPF.',
          'Passa\'ls al teu gestor amb temps, molt abans de l\'últim dia.',
          'Apunta l\'últim dia del termini al teu calendari amb un avís una setmana abans.',
        ],
      },
      { type: 'p', html: 'Amb les despeses al dia tot és més fàcil: repassa la guia de <a href="/ca/guies/despeses-deduibles-autonom">despeses deduïbles</a> i la de <a href="/ca/guies/com-fer-una-factura-autonom">com fer una factura</a>.' },
    ],
  },
];
