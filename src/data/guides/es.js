// Guías de Copermiq (castellano) — 2026-12-09, a petición de Miq: contenido
// pensado para quien busca en Google, no para quien ya usa la app.
//
// Los datos y plazos salen de fuentes oficiales leídas el 2026-12-09 (AEAT:
// manual de IVA 2025 cap. 10, instrucciones del modelo 130, calendario del
// contribuyente 2026, folleto de actividades económicas, Ley 6/2017;
// Hacienda: RD 1619/2012, art. 4). Cada guía lista sus fuentes al final.
// Lo que NO se pudo contrastar con la fuente (cuantías diarias de
// manutención, seguro de salud, cuota de RETA, vehículo) está redactado sin
// cifras y remite al gestor. No decir aquí que Copermiq «cumple Verifactu»:
// ver claude/analisis-cumplimiento-facturacion.md.
//
// Mismo orden y misma `key` que en ca.js — si cambias una guía, cambia la otra.
// Bloques: h2 {id,text} · p {html} · ul/ol {items} · table {head,rows}
//          · example {title,rows} · note {html}

export const guidesEs = [
  {
    key: 'factura',
    slug: 'como-hacer-una-factura-autonomo',
    title: 'Cómo hacer una factura siendo autónomo: datos obligatorios y ejemplo',
    description:
      'Qué datos debe llevar una factura de autónomo, cómo numerarla, cuándo basta una factura simplificada y un ejemplo completo con IVA, paso a paso.',
    short: 'Cómo hacer una factura siendo autónomo',
    lede:
      'Los datos que tiene que llevar una factura, cómo numerarla y cuándo puedes emitir una simplificada. Con un ejemplo que puedes copiar.',
    cta: {
      title: 'Que la factura salga bien a la primera',
      text: 'Copermiq numera tus facturas de forma correlativa, calcula el IVA y la retención por ti, y una vez emitida una factura real ya no se puede modificar. Pruébalo sin compromiso con datos ficticios.',
    },
    sources: [
      {
        label: 'AEAT, Manual práctico de IVA 2025: contenido de las facturas ordinarias',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2025/capitulo-10-obligac-formales-suj-registro/obligaciones-materia-facturacion/contenido-general-facturas-ordinarias.html',
      },
      {
        label: 'Reglamento de facturación (Real Decreto 1619/2012)',
        url: 'https://www.hacienda.gob.es/DocLeyes/onlinelt/c01.07.01.2012.11.30.rd.1619.facturacion_te_32776.htm',
      },
    ],
    blocks: [
      { type: 'p', html: 'Como autónomo, la factura es el documento con el que justificas lo que cobras y con el que tu cliente justifica lo que paga. Por lo general tienes que emitir una por cada servicio o venta de tu actividad, y es imprescindible cuando tu cliente es otra empresa o profesional. Si tu caso tiene alguna particularidad, consúltalo con tu gestor.' },

      { type: 'h2', id: 'datos-obligatorios', text: 'Datos que tiene que llevar una factura' },
      { type: 'p', html: 'Según la Agencia Tributaria, una factura ordinaria debe incluir, como mínimo:' },
      {
        type: 'ul',
        items: [
          '<strong>Número y, en su caso, serie.</strong> La numeración es correlativa dentro de cada serie.',
          '<strong>Fecha de expedición.</strong>',
          '<strong>Nombre y apellidos o razón social</strong> de quien emite la factura y de quien la recibe.',
          '<strong>NIF del emisor</strong> (el tuyo). El del cliente también es obligatorio cuando es una empresa o un profesional.',
          '<strong>Domicilio fiscal</strong> del emisor y del cliente. El del cliente no es obligatorio si es un particular que no actúa como empresario o profesional.',
          '<strong>Descripción de lo que facturas</strong>, con el precio unitario sin IVA y los descuentos que no estén ya incluidos en ese precio.',
          '<strong>Tipo de IVA</strong> aplicado y <strong>cuota de IVA</strong> repercutida, escrita por separado.',
          '<strong>Fecha de la operación</strong>, si es distinta de la fecha de expedición.',
          'Si la operación está exenta de IVA, la <strong>mención de la exención</strong>.',
        ],
      },
      { type: 'p', html: 'Hay menciones especiales para casos concretos, como la inversión del sujeto pasivo, el régimen especial del criterio de caja o la facturación por el destinatario. Si te encuentras en alguno, pregúntale a tu gestor qué frase debe aparecer.' },

      { type: 'h2', id: 'numeracion', text: 'Numeración y series' },
      { type: 'p', html: 'Cada serie tiene su propia numeración correlativa: 1, 2, 3… sin saltos. Muchos autónomos usan una serie por año (2026-001, 2026-002…) para que se vea de un vistazo a qué ejercicio pertenece cada factura. Las facturas rectificativas, las que corrigen otra anterior, deben ir en una serie específica.' },

      { type: 'h2', id: 'ejemplo', text: 'Ejemplo de factura con IVA' },
      { type: 'p', html: 'Con datos inventados, así quedaría una factura de un servicio con IVA general del 21 %:' },
      {
        type: 'example',
        title: 'Factura n.º 2026-014',
        rows: [
          ['Fecha de expedición', '15/12/2026'],
          ['Fecha de la operación', '30/11/2026'],
          ['Emisor', 'Marta Ejemplo Ruiz · NIF 00000000T · C/ Ejemplo, 1, 28000 Madrid'],
          ['Cliente', 'Estudio Muestra, S.L. · NIF B00000000 · Av. de la Muestra, 5, 46000 Valencia'],
          ['Descripción', 'Diseño de identidad visual: 30 horas × 40,00 €'],
          ['Base imponible', '1.200,00 €'],
          ['IVA 21 %', '252,00 €'],
          ['Total', '1.452,00 €'],
        ],
      },
      { type: 'note', html: 'Si fueras un profesional que factura a otra empresa o profesional, normalmente tendrías que aplicar además una <strong>retención de IRPF</strong>, que se resta del total. El porcentaje depende de tu caso: confírmalo con tu gestor.' },

      { type: 'figure', name: "editar-factura", alt: "Pantalla de Copermiq para editar una factura: líneas con precio, IVA e IRPF, notas y resumen con el total.", caption: "Así queda una factura en Copermiq: cada línea con su IVA y su retención, y el resumen con la base, el IVA, el IRPF y el total ya calculados. Captura real de la app, con una cuenta de ejemplo y datos ficticios." },

      { type: 'h2', id: 'simplificada', text: 'Cuándo basta una factura simplificada' },
      { type: 'p', html: 'La factura simplificada (el «ticket con NIF») lleva menos datos y se puede emitir cuando el importe no supera <strong>400 euros, IVA incluido</strong>. El límite sube hasta <strong>3.000 euros, IVA incluido</strong>, en actividades como la venta al por menor, la hostelería, el transporte de personas, la peluquería o los aparcamientos y peajes. Tampoco se puede usar en todos los casos (por ejemplo, en entregas intracomunitarias). Si tu cliente es una empresa y la necesita completa, tienes que emitírsela completa.' },

      { type: 'h2', id: 'plazo', text: 'Cuándo hay que emitirla' },
      { type: 'p', html: 'La regla general es expedir la factura en el momento de hacer la operación. Si tu cliente es empresario o profesional, el plazo se amplía hasta el día 16 del mes siguiente al de la operación.' },

      { type: 'h2', id: 'conservar', text: 'Cuánto tiempo hay que conservarlas' },
      { type: 'p', html: 'Tienes que guardar una copia de las facturas que emites y las que recibes, ordenadas y sin alterar. El plazo de referencia es el de prescripción tributaria, de 4 años, aunque otras normas, como el Código de Comercio, piden conservar la documentación más tiempo. Pregúntale a tu gestor cuál te conviene.' },

      { type: 'h2', id: 'errores', text: 'Errores frecuentes' },
      {
        type: 'ul',
        items: [
          'Saltarse un número de la serie o repetirlo.',
          'Cambiar una factura ya enviada en lugar de emitir una rectificativa.',
          'Olvidar la fecha de la operación cuando es distinta de la de expedición.',
          'No separar la cuota de IVA, o no dejar claro si el precio lleva IVA incluido.',
          'Poner el NIF o el domicilio del cliente incompletos.',
        ],
      },
      { type: 'p', html: 'Si después quieres saber qué tienes que presentar cada trimestre con tus facturas, sigue con la guía de los <a href="/guias/modelos-303-y-130-autonomos">modelos 303 y 130</a>.' },
    ],
  },

  {
    key: 'modelos',
    slug: 'modelos-303-y-130-autonomos',
    title: 'Modelo 303 y modelo 130: qué son y cuándo se presentan',
    description:
      'Qué es el modelo 303 (IVA) y el modelo 130 (IRPF), quién tiene que presentarlos, cuándo, cómo se calculan con un ejemplo y qué datos necesita tu gestoría.',
    short: 'Modelos 303 y 130',
    lede:
      'Los dos impuestos trimestrales de la mayoría de autónomos: qué son, cómo se calcula cada uno, con un ejemplo, y cuándo toca presentarlos.',
    cta: {
      title: 'Tus números del trimestre, ya calculados',
      text: 'Copermiq prepara las cifras del trimestre en las casillas de cada modelo para que las revises o se las pases a tu gestor. No presenta nada por ti: eso lo sigues haciendo tú o tu gestoría.',
    },
    sources: [
      {
        label: 'AEAT, Modelo 130: instrucciones',
        url: 'https://sede.agenciatributaria.gob.es/Sede/impuestos-tasas/impuesto-sobre-renta-personas-fisicas/modelo-130-irpf______esionales-estimacion-directa-fraccionado_/instrucciones.html',
      },
      {
        label: 'AEAT, Calendario del contribuyente 2026: plazos de presentación y domiciliación',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2026/plazos-presentacion-autoliquidaciones-domiciliacion-bancaria.html',
      },
      {
        label: 'AEAT, Actividades económicas: pagos fraccionados',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/folleto-actividades-economicas/3-impuesto-sobre-renta-personas-fisicas/3_7-pagos-fraccionados.html',
      },
    ],
    blocks: [
      { type: 'p', html: 'Si eres autónomo con IVA general y tributas en estimación directa, cada trimestre tienes dos citas con Hacienda: el <strong>modelo 303</strong>, que trata del IVA, y el <strong>modelo 130</strong>, que trata del IRPF. No son impuestos nuevos: son pagos a cuenta que luego se ajustan en tus declaraciones anuales.' },

      { type: 'h2', id: 'modelo-303', text: 'Modelo 303: el IVA del trimestre' },
      { type: 'p', html: 'El modelo 303 es la autoliquidación trimestral del IVA. En esencia, compara el IVA que has cobrado a tus clientes (<em>IVA repercutido</em>) con el que has pagado en tus gastos deducibles (<em>IVA soportado</em>). Si el primero es mayor, ingresas la diferencia; si el segundo es mayor, el resultado sale a compensar o a devolver, según el caso.' },

      { type: 'h2', id: 'modelo-130', text: 'Modelo 130: el pago a cuenta del IRPF' },
      { type: 'p', html: 'El modelo 130 es el pago fraccionado del IRPF para autónomos en estimación directa, normal o simplificada. Se calcula con el rendimiento acumulado <strong>desde el 1 de enero</strong> hasta el final del trimestre:' },
      {
        type: 'ol',
        items: [
          'Ingresos íntegros menos gastos deducibles (incluidas amortizaciones) = <strong>rendimiento neto</strong>.',
          'El <strong>20 %</strong> del rendimiento neto, si es positivo.',
          'A ese 20 % se le restan los pagos de los trimestres anteriores del año y las retenciones que te hayan practicado tus clientes.',
        ],
      },
      { type: 'p', html: 'Si el resultado sale positivo, lo ingresas. Si sale negativo en el primer, segundo o tercer trimestre, marcas «a deducir» y se descuenta de los pagos siguientes del mismo año. Si sale cero, o negativo en el cuarto trimestre, se presenta como «negativa».' },

      { type: 'h2', id: 'ejemplo', text: 'Ejemplo con números' },
      { type: 'p', html: 'Una autónoma, sin retenciones, con estos datos en el primer trimestre: 6.000 € de ingresos y 1.500 € de gastos (sin contar el IVA), con IVA al 21 % en las facturas que emite y en los gastos.' },
      {
        type: 'table',
        head: ['', 'Cálculo', 'Resultado'],
        rows: [
          ['<strong>Modelo 303</strong>', 'IVA repercutido (21 % de 6.000 €) menos IVA soportado (21 % de 1.500 €)', '1.260 € − 315 € = <strong>945 € a ingresar</strong>'],
          ['<strong>Modelo 130</strong> (1T)', '20 % de (6.000 € − 1.500 €)', '20 % de 4.500 € = <strong>900 € a ingresar</strong>'],
        ],
      },
      { type: 'p', html: 'En el segundo trimestre, con 12.000 € de ingresos y 3.600 € de gastos acumulados desde enero, el modelo 130 sería el 20 % de 8.400 €, es decir, 1.680 €, menos los 900 € ya pagados en el primer trimestre: <strong>780 € a ingresar</strong>.' },

      { type: 'figure', name: "fiscales", alt: "Pantalla de Copermiq con el modelo 303 de un trimestre convertido a las casillas oficiales de la AEAT.", caption: "El modelo 303 de un trimestre en Copermiq, con los datos que has ido introduciendo traducidos a las casillas oficiales. Captura real de la app, con una cuenta de ejemplo y datos ficticios." },

      { type: 'h2', id: 'quien', text: 'Quién no tiene que presentar el 130' },
      {
        type: 'ul',
        items: [
          'Los profesionales cuyas facturas del año anterior llevaron retención de IRPF en al menos el <strong>70 %</strong> de sus ingresos no presentan el modelo 130 (en el inicio de actividad se mira el porcentaje del trimestre).',
          'Si estás en <strong>módulos</strong> (estimación objetiva), el pago a cuenta del IRPF se hace con el modelo 131, no con el 130.',
        ],
      },
      { type: 'p', html: 'Además, hay una minoración de entre 25 y 100 euros por trimestre si tus rendimientos netos del año anterior fueron de 12.000 euros o menos, y una deducción por vivienda habitual en casos concretos. Si crees que te puede afectar, tu gestor lo confirmará.' },

      { type: 'h2', id: 'plazos', text: 'Plazos de presentación' },
      {
        type: 'table',
        head: ['Trimestre', 'Plazo de presentación'],
        rows: [
          ['1T (enero a marzo)', 'Del 1 al 20 de abril'],
          ['2T (abril a junio)', 'Del 1 al 20 de julio'],
          ['3T (julio a septiembre)', 'Del 1 al 20 de octubre'],
          ['4T (octubre a diciembre)', 'Del 1 al 30 de enero del año siguiente'],
        ],
      },
      { type: 'p', html: 'Cuando el último día cae en sábado o en un día inhábil, el plazo termina el primer día hábil siguiente. Si domicilias el pago, el plazo es más corto. Tienes todas las fechas en la guía del <a href="/guias/calendario-fiscal-trimestral-autonomo">calendario fiscal trimestral</a>.' },

      { type: 'h2', id: 'gestoria', text: 'Qué datos necesita tu gestoría' },
      {
        type: 'ul',
        items: [
          'Las facturas emitidas del trimestre, con sus bases, IVA y retenciones.',
          'Las facturas de gastos, con su justificante, y el IVA soportado de cada una.',
          'Los pagos a cuenta y los modelos de los trimestres anteriores del año.',
          'Cualquier operación fuera de lo habitual: compras de inmovilizado, facturas rectificativas o cobros pendientes.',
        ],
      },
      { type: 'p', html: 'Cuanto más ordenado lo tengas antes del día 1 del plazo, menos prisas. Y si no sabes qué gastos cuentan, la guía de <a href="/guias/gastos-deducibles-autonomo">gastos deducibles</a> te ayuda.' },
    ],
  },

  {
    key: 'gastos',
    slug: 'gastos-deducibles-autonomo',
    title: 'Gastos deducibles de un autónomo: qué puedes desgravar y qué guardar',
    description:
      'Qué gastos puede deducirse un autónomo en estimación directa: requisitos, ejemplos, suministros de la vivienda (regla del 30 %), manutención y gastos de difícil justificación.',
    short: 'Gastos deducibles del autónomo',
    lede:
      'Qué gastos puedes restar de tus ingresos, qué hay que cumplir para que Hacienda los acepte y qué documentos conviene guardar.',
    cta: {
      title: 'Cada gasto, con su IVA y en su sitio',
      text: 'En Copermiq registras tus gastos con su IVA y los tienes juntos para que cada trimestre salgan los números calculados. Pruébalo sin compromiso con datos ficticios.',
    },
    sources: [
      {
        label: 'AEAT, Manual práctico de Renta 2025: rendimientos de actividades económicas en estimación directa',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c07-rendimientos-actividades-economicas-estimacion-directa/cuadro-resumen.html',
      },
      {
        label: 'AEAT, Novedades de la Ley 6/2017 (suministros y manutención)',
        url: 'https://sede.agenciatributaria.gob.es/Sede/irpf/novedades-impuesto/novedades-normativa/principales-novedades-tributarias-introducidas-ley-6_2017.html',
      },
    ],
    blocks: [
      { type: 'p', html: 'Un gasto deducible es el que restas de tus ingresos para calcular tu rendimiento neto, que es sobre lo que pagas el IRPF. Cuantos más gastos reales y bien justificados tengas, menos rendimiento neto sale. Pero Hacienda solo los acepta si cumplen unas condiciones.' },

      { type: 'h2', id: 'requisitos', text: 'Condiciones generales' },
      { type: 'p', html: 'Como regla general, para que un gasto sea deducible tiene que cumplir tres cosas:' },
      {
        type: 'ul',
        items: [
          '<strong>Estar vinculado a tu actividad.</strong> Es un gasto que haces para poder trabajar, no uno personal.',
          '<strong>Estar justificado</strong>, normalmente con una factura a tu nombre y con tu NIF.',
          '<strong>Estar registrado</strong> en tus libros de gastos del ejercicio.',
        ],
      },
      { type: 'p', html: 'Para deducir además el IVA de ese gasto en el modelo 303 necesitas una factura completa a tu nombre.' },

      { type: 'h2', id: 'habituales', text: 'Gastos que suelen ser deducibles' },
      {
        type: 'ul',
        items: [
          'Alquiler del local u oficina y gastos de comunidad.',
          'Material, herramientas y equipos para tu trabajo.',
          'Programas informáticos y suscripciones que usas en tu actividad.',
          'Formación relacionada con tu actividad.',
          'Publicidad y marketing.',
          'Servicios de asesoría o gestoría.',
          'Seguros vinculados a la actividad.',
          'Las cotizaciones del propio autónomo a la Seguridad Social.',
        ],
      },
      { type: 'p', html: 'La lista no es cerrada ni vale para todo el mundo: depende de tu actividad. Si dudas de un gasto concreto, antes de deducirlo, pregúntale a tu gestor.' },

      { type: 'h2', id: 'vivienda', text: 'Suministros de la vivienda donde trabajas' },
      { type: 'p', html: 'Si trabajas desde casa, puedes deducir parte del agua, el gas, la electricidad, el teléfono y el internet. La regla es multiplicar el <strong>30 %</strong> por la proporción de metros cuadrados de la vivienda que dedicas a la actividad, salvo que pruebes un porcentaje mayor o menor.' },
      {
        type: 'example',
        title: 'Ejemplo',
        rows: [
          ['Vivienda', '100 m²'],
          ['Espacio dedicado a la actividad', '40 m² (el 40 %)'],
          ['Suministros del año', '5.000 €'],
          ['Porcentaje deducible', '30 % × 40 % = 12 %'],
          ['Importe deducible', '600 €'],
        ],
      },

      { type: 'h2', id: 'manutencion', text: 'Gastos de manutención' },
      { type: 'p', html: 'Las comidas del propio autónomo pueden deducirse, con límites diarios fijados por reglamento, si cumplen todo esto: son gastos tuyos, se hacen en el desarrollo de la actividad, se producen en establecimientos de restauración y hostelería y se pagan con <strong>algún medio electrónico de pago</strong> (tarjeta, bizum, transferencia…). Consulta con tu gestor los importes vigentes.' },

      { type: 'h2', id: 'dificil', text: 'Gastos de difícil justificación' },
      { type: 'p', html: 'Si estás en <strong>estimación directa simplificada</strong>, puedes aplicar además una cantidad por gastos de difícil justificación: el <strong>5 %</strong> de la diferencia positiva entre ingresos y gastos, con un máximo de <strong>2.000 euros</strong> al año. En la estimación directa normal no existe.' },
      { type: 'p', html: 'Por ejemplo, si tus ingresos menos tus gastos suman 20.000 euros, puedes sumar 1.000 euros más de gastos deducibles (el 5 %).' },

      { type: 'h2', id: 'vehiculo', text: 'El coche y otros casos delicados' },
      { type: 'p', html: 'Los vehículos, los móviles de uso mixto y las comidas con clientes son los gastos que más preguntas generan. Como regla, Hacienda es más estricta cuanto más se parece un gasto a uno personal: por ejemplo, el vehículo solo suele ser deducible si se usa exclusivamente en la actividad, con excepciones. Si tienes uno de estos casos, consúltalo antes con tu gestor.' },

      { type: 'h2', id: 'guardar', text: 'Qué hay que guardar' },
      {
        type: 'ul',
        items: [
          'La factura de cada gasto, completa y a tu nombre.',
          'El justificante de pago, sobre todo en los gastos en los que el medio de pago importa.',
          'Todo ordenado por trimestre y sin alterar. Piensa en conservarlo, como mínimo, los 4 años de prescripción tributaria.',
        ],
      },
      { type: 'figure', name: "editar-gasto", alt: "Pantalla de Copermiq para editar un gasto con la factura del proveedor adjunta, la base, el IVA y el porcentaje deducible.", caption: "Un gasto en Copermiq con su factura adjunta, el IVA y el porcentaje deducible, para que lo tengas todo junto cuando llegue el trimestre. Captura real de la app, con una cuenta de ejemplo y datos ficticios." },

      { type: 'p', html: 'Con los gastos al día, el cálculo del trimestre se hace solo: lo verás en la guía de los <a href="/guias/modelos-303-y-130-autonomos">modelos 303 y 130</a>.' },
    ],
  },

  {
    key: 'calendario',
    slug: 'calendario-fiscal-trimestral-autonomo',
    title: 'Calendario fiscal trimestral del autónomo: fechas de los modelos 303, 130, 111 y 115',
    description:
      'Fechas de presentación y domiciliación de los modelos trimestrales del autónomo (303, 130, 111 y 115), qué pasa si el plazo cae en fin de semana y una rutina para no olvidarlas.',
    short: 'Calendario fiscal trimestral',
    lede:
      'Las fechas de cada trimestre en una sola tabla, con la excepción de enero que más se olvida y qué hacer si el plazo cae en fin de semana.',
    cta: {
      title: 'Que no se te pase ninguna fecha',
      text: 'El plan Pro de Copermiq te avisa de las fechas fiscales y tiene un calendario fiscal visual con el año completo. Empieza con la versión LT, sin compromiso.',
    },
    sources: [
      {
        label: 'AEAT, Calendario del contribuyente 2026: plazos de presentación y domiciliación',
        url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2026/plazos-presentacion-autoliquidaciones-domiciliacion-bancaria.html',
      },
      {
        label: 'AEAT, Modelo 130: instrucciones',
        url: 'https://sede.agenciatributaria.gob.es/Sede/impuestos-tasas/impuesto-sobre-renta-personas-fisicas/modelo-130-irpf______esionales-estimacion-directa-fraccionado_/instrucciones.html',
      },
    ],
    blocks: [
      { type: 'p', html: 'Los plazos de los modelos trimestrales siguen el mismo patrón cada año. Esta tabla recoge las fechas del calendario oficial de la Agencia Tributaria de 2026, que se repiten en lo esencial en los años siguientes; antes de cada trimestre, confirma las fechas exactas en el calendario del contribuyente de la AEAT.' },

      { type: 'h2', id: 'tabla', text: 'Fechas de presentación' },
      {
        type: 'table',
        head: ['Trimestre', 'Modelos 303 (IVA) y 130 (IRPF)', 'Modelos 111 y 115 (retenciones)'],
        rows: [
          ['1T (enero a marzo)', 'Del 1 al 20 de abril', 'Del 1 al 20 de abril'],
          ['2T (abril a junio)', 'Del 1 al 20 de julio', 'Del 1 al 20 de julio'],
          ['3T (julio a septiembre)', 'Del 1 al 20 de octubre', 'Del 1 al 20 de octubre'],
          ['4T (octubre a diciembre)', '<strong>Del 1 al 30 de enero</strong>', 'Del 1 al 20 de enero'],
        ],
      },
      { type: 'note', html: '<strong>La excepción de enero.</strong> En el cuarto trimestre, los modelos 303 y 130 tienen diez días más de plazo (hasta el 30 de enero) que los de retenciones, 111 y 115 (hasta el 20 de enero). Es la fecha que más se confunde.' },

      { type: 'figure', name: "calendario", alt: "Calendario fiscal de Copermiq con las fechas de los modelos 303, 130 y 390 y el almacén de documentos fiscales.", caption: "El calendario fiscal de Copermiq, con la próxima fecha de cada modelo y el almacén donde guardar los documentos que te pasa tu gestor. Captura real de la app, con una cuenta de ejemplo y datos ficticios." },

      { type: 'h2', id: 'domiciliacion', text: 'Si domicilias el pago' },
      { type: 'p', html: 'Si pagas con domiciliación bancaria, el plazo es más corto: en 2026 llegó hasta el día 15 de abril, julio y octubre, y hasta el 27 de enero para el cuarto trimestre del año anterior en los modelos 303 y 130. Si quieres domiciliar, mira cada año la fecha exacta en el calendario de la AEAT.' },

      { type: 'h2', id: 'finde', text: 'Qué pasa si el último día cae en fin de semana' },
      { type: 'p', html: 'Cuando el vencimiento coincide con sábado, domingo o un día inhábil, el plazo termina el primer día hábil siguiente. No hace falta adelantarse, pero tampoco conviene apurar: la presentación y el pago son más fáciles cuando todavía hay margen.' },

      { type: 'h2', id: 'que-modelo', text: 'Qué modelo es cada uno' },
      {
        type: 'ul',
        items: [
          '<strong>Modelo 303:</strong> el IVA del trimestre.',
          '<strong>Modelo 130:</strong> pago a cuenta del IRPF en estimación directa (el 131 es el equivalente en módulos).',
          '<strong>Modelo 111:</strong> retenciones de rendimientos del trabajo y de profesionales, si pagas nóminas o facturas con retención.',
          '<strong>Modelo 115:</strong> retenciones de alquileres, si pagas el alquiler de un local con retención.',
        ],
      },
      { type: 'p', html: 'No todos los autónomos presentan todos: cada uno depende de tu actividad. Los detalles de los dos más habituales están en la guía de los <a href="/guias/modelos-303-y-130-autonomos">modelos 303 y 130</a>.' },
      { type: 'p', html: 'Además de los trimestrales hay declaraciones anuales, como el resumen anual del IVA, el modelo 347 o la Renta, cada una con su propio calendario.' },

      { type: 'h2', id: 'rutina', text: 'Una rutina para no olvidarlo' },
      {
        type: 'ol',
        items: [
          'En la última semana del trimestre, revisa que todas las facturas emitidas y todos los gastos estén registrados.',
          'Los primeros días del trimestre siguiente, comprueba los números del IVA y del IRPF.',
          'Pásaselos a tu gestor con tiempo, mucho antes del último día.',
          'Apunta el último día del plazo en tu calendario con un aviso una semana antes.',
        ],
      },
      { type: 'p', html: 'Con los gastos al día todo es más fácil: repasa la guía de <a href="/guias/gastos-deducibles-autonomo">gastos deducibles</a> y la de <a href="/guias/como-hacer-una-factura-autonomo">cómo hacer una factura</a>.' },
    ],
  },
];
