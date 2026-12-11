const paragraph = text => ({ type: 'paragraph', text });
const link = (href, label) => ({ type: 'link', href, label });
const reference = (url, label) => ({ type: 'references', items: [{ url, label }] });
const section = (id, title, ...blocks) => ({
  id,
  title,
  blocks: blocks.map(block => typeof block === 'string' ? paragraph(block) : block)
});

const packingPhoto = {
  image: 'assets/seo-pages/process-visual-packing-station-0816566.jpg',
  alt: 'Cabinet components prepared for packing at Asina Global’s manufacturing partner',
  caption: 'Packing reference · Asina Global’s manufacturing partner'
};

const loadingPhoto = {
  image: 'assets/seo-pages/supplier-guide-visual-loading-logistics-e5b366e.jpg',
  alt: 'Shipping container loading at Asina Global’s manufacturing partner',
  caption: 'Loading reference · Asina Global’s manufacturing partner'
};

const productionPhoto = {
  image: 'assets/seo-pages/supplier-guide-visual-assembly-line-overview-54cc0aa.jpg',
  alt: 'Cabinetry assembly line at Asina Global’s manufacturing partner',
  caption: 'Production reference · Asina Global’s manufacturing partner'
};

const topics = [
  ['supplier-guide', 'how-to-choose-wholesale-cabinet-supplier', 'Where to source a cabinet package', 'Cabinet warehouses, dealers, showrooms and project suppliers solve different procurement problems. Start with the order scale and services you need, then compare bids against the same scope.', 'Compare wholesale cabinet suppliers'],
  ['lead-times', 'cabinet-lead-times-builders-import-stock', 'Schedule decisions before production', 'Work backward from the first receiving date through approvals, production and freight. Confirm actual stock or project milestones before scheduling installation, and split repeat orders into phases where the site requires it.', 'Plan cabinet lead times and phases'],
  ['container-economics', 'how-many-kitchens-fit-40ft-container', 'Check shipment size before booking', 'Use carton dimensions and weight to compare full-container and smaller-order options. The equipment specification and a packing plan determine what can travel together.', 'Estimate kitchens per 40-foot container'],
  ['landed-cost', 'landed-cost-imported-cabinets', 'Compare delivered costs', 'Set one delivery point for every quote. The landed-cost guide explains which charges belong in the comparison and includes a worksheet for using your own figures.', 'Calculate landed cost for imported cabinets'],
  ['import-vs-domestic', 'import-vs-domestic-cabinets-cost', 'Compare domestic and overseas sourcing', 'Give both suppliers the same drawings, quantities and handoff point. Compare confirmed timing, quality checks and all remaining buyer costs before choosing a source.', 'Compare imported and domestic cabinet quotes'],
  ['shipping-responsibility', 'cabinet-import-shipping-responsibility', 'Assign freight and receiving roles', 'Write the rule, version and named place in the quote and identify who clears, insures and receives the shipment. Agree how the team will record delivery exceptions.', 'Review cabinet shipping terms and responsibilities'],
  ['imported-quality', 'imported-cabinet-quality-qa', 'Set a cabinet inspection baseline', 'Agree on drawings, samples, sampling and release criteria before production. Review how carton labels and inspection records will carry those approvals through receiving.', 'Build a pre-shipment cabinet inspection checklist'],
  ['rfq', 'rfq-procurement-resources', 'Prepare the bid request', 'Start with the categories, quantities, destination and target dates. Use the checklist to request comparable bids and flag any decisions the project team still needs to make.', 'Prepare a cabinet and countertop RFQ']
];

function summaryArticle(article, [id, slug, title, summaryText, summaryLinkText]) {
  return {
    ...article,
    id,
    label: title,
    visibleTitle: title,
    description: summaryText,
    sections: [],
    summaryOnly: true,
    summaryText,
    summaryLinkText,
    summaryPath: `/${slug}/`
  };
}

export function normalizeImportHub(page) {
  if (page.id === 'import-planning') {
    const overview = page.articles.find(article => article.id === 'importer-resources');
    return {
      ...page,
      articles: [
        {
          ...overview,
          description: 'Start with the project, the buyer’s responsibilities and the documents available for review.',
          sections: [
            section('import-review-inputs', 'Bring the essentials to import review',
              'Share the product categories, project destination, approximate quantities, first receiving milestone and decisions still open. If the project fits the supply program, Asina requests drawings and specifications by email.'),
            section('import-combined-scope', 'Review related product categories together',
              'Cabinetry, countertops and furniture can be reviewed as one project. List each category and its intended handoff so the quote can show what the buyer and other trades still need to arrange.',
        link('/wholesale-cabinet-supply-for-dealers/', 'Review the wholesale cabinet program for dealers'))
          ]
        },
        ...topics.map(topic => summaryArticle(page.articles.find(article => article.id === topic[0]), topic))
      ]
    };
  }
  if (page.id === 'manufacturing-quality' || page.id === 'project-review') {
    const isQualityHub = page.id === 'manufacturing-quality';
    const [id, slug, , summaryText, summaryLinkText] = topics[isQualityHub ? 6 : 7];
    const title = isQualityHub ? 'Cabinet inspection and packing records' : 'Cabinet, surface and furniture bid preparation';
    const topic = [id, slug, title, summaryText, summaryLinkText];
    return { ...page, articles: page.articles.map(article => article.id === topic[0] ? summaryArticle(article, topic) : article) };
  }
  return page;
}

const guides = {
  'how-to-choose-wholesale-cabinet-supplier': {
    lead: 'Choose a wholesale cabinet supplier by comparing five supply models against the same cabinet schedule, receiving date and scope. Then verify inventory or production milestones, the drawing and sample approvals included, and who handles quality checks and shortages. For repeat buildings or stores, ask for a documented release and replacement process.',
    related: ['import-planning', 'wholesale-cabinet-supply-for-dealers', 'cabinet-lead-times-builders-import-stock', 'imported-cabinet-quality-qa'],
    photo: productionPhoto,
    sections: [
      section('compare-five-models', 'Five ways to buy a cabinet package',
        'Start with the way the product is supplied. A ready-to-assemble warehouse can be a practical route when the required pieces are in stock and your crew can assemble them. Confirm inventory by item, including exposed panels and fillers, then price the time and space the crew needs to assemble and sort the order.',
        'An assembled-stock wholesaler can reduce on-site assembly when the standard range matches the layouts. Ask about dealer eligibility, case construction and whether doors and trim are available in the same finish. A showroom can help when a smaller job needs design and selection support. Ask for a clear list of included support and delivery services.',
        'An import project supplier can be a fit for repeat configurations when the schedule can accommodate submittals, manufacturing checks, packing and freight. Confirm how the supplier handles revisions, finish acceptance and change orders before assigning responsibility. A dealer supply program is a separate route for resellers serving their own project accounts. Ask how the supplier manages the dealer relationship, revision requests and replacement parts.',
        link('/wholesale-cabinet-supply-for-dealers/', 'Review the Florida cabinet dealer program')),
      section('supplier-quote-comparison', 'Compare the full scope of each bid',
        'Issue the same drawing revision and schedule to each bidder. Number cabinet runs and list their widths, handed layouts, box material, assembly state, hardware, finish and accessory references. Add a separate line for items with field-dependent dimensions or decisions the design team still needs to make. Ask bidders to return their exclusions next to the affected lines.',
        'Record quote boundaries in three columns: included, separately priced and supplied by another party. If a showroom includes design support and a wholesaler prices cabinet delivery only, the difference matters to the project even if the cabinet subtotal looks comparable. Write down who reviews clearances and who supplies field measurements before assuming the scopes match.',
        'Compare bids at one receiving point. A warehouse pickup, a terminal handover and a site delivery leave different charges and responsibilities with the buyer. If a project needs countertops or furniture as well, use the same room identifiers across schedules and ask who owns dimensions, fabrication, installation and any protection during storage.',
        link('/import-vs-domestic-cabinets-cost/', 'Compare imported and domestic cabinet bids at the same handoff')),
      section('supplier-verification', 'Ask for the records you will receive',
        'Ask the supplier to show an example of its drawing review, inspection report or packing list, with confidential customer information removed. Check whether a defect can be traced to a specific item and approval revision. Request the name or role of the person who decides whether a finish exception is acceptable and the person who signs production release.',
        'For stock packages, check the reserves and the time for any missing components. For production orders, agree whether an approved sample, prototype or first production inspection controls the repeat run. Confirm which choices can change before order release, after a drawing revision and after manufacturing starts. Ask how the supplier will document a change that affects cost or the receiving date.',
        'Agree the process for shortages and later replacements. Ask whether replacements must use the original batch or finish control, what information the receiver needs to record, and how a replacement request is tied back to the quote. For a small job, those answers can matter more than factory access. For recurring work, they help keep the same issue from spreading to the next release.'),
      section('supplier-decision', 'Decide before you commit an installation date',
        'For a single urgent job, obtain written confirmation of complete stock, including visible finish pieces, before committing installers. For a recurring program, use one representative room to check the drawing, finish sample, packing and receiving sequence. Set a date for each approval and identify the person responsible for moving a decision forward.',
        'In Central Florida, check where the goods will actually be received. A local pickup may work when the crew has a suitable vehicle and storage. For a building with restricted access or a short delivery window, ask who confirms the appointment and which equipment will be needed. Match those answers to the site plan before selecting the supplier.',
        'Asina Global supplies project packages and is one of the types of supplier discussed in this guide. Bring your scope, quantities, finish direction and first receiving date to the initial review. Compare any proposal you receive with the same decision criteria you use for other suppliers.',
        'If your project specifies regulated composite wood products, ask for documentation tied to the proposed panel. The EPA lists a TSCA Title VI formaldehyde emission limit of 0.09 ppm for particleboard. Product-specific documentation is what lets a buyer assess the material proposed in the quote.',
        reference('https://www.epa.gov/formaldehyde/frequent-questions-regulated-stakeholders-about-implementing-formaldehyde-standards', 'EPA guidance on composite wood products'),
        link('/cabinet-lead-times-builders-import-stock/', 'Build a cabinet lead-time schedule'),
        link('/imported-cabinet-quality-qa/', 'Review pre-shipment inspection records'))
    ]
  },
  'cabinet-lead-times-builders-import-stock': {
    lead: 'A cabinet lead time should run from a named approval or order date to a named receiving milestone. Verify exact stock availability or get written dates for drawing approval, production, packing, freight and delivery. Work backward from the site’s first receiving date and leave time to inspect the delivery before installation.',
    related: ['imported-cabinet-quality-qa', 'rfq-procurement-resources', 'manufacturing-quality'],
    photo: productionPhoto,
    sections: [
      section('supply-schedule-types', 'When the cabinet schedule starts',
        'For a stock order, ask whether the quote reflects inventory that can be reserved today. Confirm each size and finish as well as matching toe kicks, fillers, panels, moldings and hardware. A mostly complete package can still delay a room if the missing piece affects fit, countertop dimensions or an exposed elevation.',
        'For made-to-order stock work or imported supply, determine which event commits the production slot. An initial quote, paid deposit and release of approved drawings can fall on different days. Ask which finish or mockup decisions can progress in parallel and which decisions hold the entire order. Identify drawings that can be approved independently when a package will ship in stages.',
        'Write an end date that everyone can interpret. A factory-complete date tells production what to target, while a delivered date tells the site when to arrange labor. Customs clearance, inland delivery, site appointments and the inspection of cartons remain separate milestones even if one party coordinates more than one of them.'),
      section('receiving-backward-plan', 'Build a schedule from the receiving appointment',
        'Put the first receiving appointment on the calendar and subtract the time needed for staging and a count before installation. Then ask the carrier and customs broker for the freight assumptions that affect that appointment. Request timing for booking, pickup, transit, customs clearance and inland delivery against the actual destination, rather than guessing from a door-to-port transit time.',
        'Ask the supplier for separate production, inspection and packing milestones. Confirm when a mockup is required and when its approval becomes final. Where dimensions depend on site conditions, include the time to verify those conditions and issue the drawing revision. Give that review a named owner, a deadline and a backup contact.',
        'A planning example is a builder with two buildings that turn over in different months. The first release contains the model unit and building A, and the second follows the readiness of building B. A revised vanity dimension in building B need not hold the first phase if the purchase order, drawings and packing documents clearly identify their separate scopes.',
        'For federally procured projects, check the contract’s schedule requirements. When FAR 52.236-15 applies, the clause calls for an initial work schedule within five days after work begins unless the contracting officer specifies another period. The schedule includes material acquisition. Request separate supplier dates for approvals, production and receiving for each cabinet phase.',
        reference('https://www.acquisition.gov/far/52.236-15', 'Federal Acquisition Regulation construction schedule clause')),
      section('approval-cutoffs', 'Set phase cutoffs before the first release',
        'For repeat units, define what the sample unit approves: appearance, cabinet dimensions, operational clearances, hardware, or a combination. Note any details still awaiting field checks so the team does not interpret the approval as universal. Group repeated runs by building, floor or store and identify all alternate layouts below each phase heading.',
        'Request a carton-label example before the packing cutoff. Labels that include phase, drawing or item identifiers and unit locations reduce sorting time on site. If materials ship in phases, have the buyer and receiver agree which parts must arrive together to keep rooms installable. Track common parts separately from unusual or handed configurations.',
        'Keep updated copies of the phase schedule with procurement, site management and the installer. When a decision slips, record the new date, affected scope and the person approving the change. Ask for a revised commitment rather than carrying forward an estimate that relied on the previous drawings.',
        link('/how-many-kitchens-fit-40ft-container/', 'Check whether cabinets for each phase fit one container')),
      section('lead-time-questions', 'Questions to settle with the builder and supplier',
        'How far ahead should a builder plan? Start once the room count, drawings, finish direction and first install milestone are known well enough to review. When some values are still estimates, send them with the open decisions clearly identified. The supplier can flag which decisions must be resolved before a quote can become a schedule.',
        'Can an urgent package still use imported supply? Compare in writing against complete local inventory and other sources. If the site cannot accommodate approval, production and freight milestones, a suitable in-stock option may better fit the schedule. Where repeat phases can be released separately, price and plan both paths before mixing products.',
        'What happens when a milestone changes? Tell the receiving and installation teams which dates are estimates and which have written commitments. Establish who monitors drawing approval, packing release and the delivery appointment. Recheck site access immediately before dispatch and agree how to store goods if the installation area becomes unavailable.',
        link('/imported-cabinet-quality-qa/', 'Plan cabinet quality checks before dispatch'),
        link('/rfq-procurement-resources/', 'Prepare a cabinet bid request'),
        link('/process/', 'See the Asina Global project review and supply process'))
    ]
  },
  'how-many-kitchens-fit-40ft-container': {
    lead: 'Maersk lists 76.4 m³ of nominal capacity in one 40-foot high-cube dry container specification. Actual kitchen count depends on usable space, the packed cabinet schedule and route limits. With an assumed 60 m³ of usable space and 3 m³ per kitchen, the first estimate is 20 before weight and loading checks.',
    photo: { ...loadingPhoto, priority: true },
    sections: [
      section('high-cube-specification', 'Nominal space, usable space and payload',
        'A carrier specification describes the equipment, while a loading plan describes your cargo. Maersk lists a nominal 76.4 m³ and a maximum payload of 28,690 kg for its steel 40-foot high cube. Confirm the exact container model, dimensions, door opening and payload with the carrier. Ports, chassis and truck routes may impose lower limits.',
        'Inside space cannot all be assigned to cartons. Pallet gaps, mixed box heights, non-stackable items and space for blocking or bracing reduce what you can use. Get the usable volume from the party preparing the load plan. Compare like equipment when reviewing bids: the estimate for a standard 40-footer may be different from the estimate for a high cube.',
        reference('https://www.maersk.com/support/faqs/2023/10/09/cargo-weight-limit', 'Maersk maximum payload and nominal capacity by container')),
      section('container-worked-example', 'Example packing calculation for repeat kitchens',
        'Suppose each kitchen has 15 base and wall cartons at 0.14 m³ and 20 kg each, plus six cartons of trim, fronts and hardware at 0.15 m³ and 20 kg each. The 21 cartons total 3.0 m³ and 420 kg per kitchen. These are sample inputs to illustrate the calculation. Use the project’s actual packed dimensions, carton count and gross weights before booking.',
        'Assume a planner allows 60 m³ of usable space and a route limit of 20,000 kg. The volume check is 60 ÷ 3 = 20 kitchens. The weight check is 20,000 ÷ 420, rounded down to 47 kitchens. The lower count is 20, or 420 cartons weighing 8,400 kg before any uncounted pallets and bracing. Confirm the load arrangement before treating 20 as a usable count.',
        'The table compares three hypothetical package sizes at the same assumed 60 m³ usable volume. The counts are upper bounds by volume alone. A design with bulky assembled pantry units, loose decorative items or a countertop crate may be more constrained by footprint or weight. If cargo differs by phase, calculate each phase independently.',
        { type: 'table', rows: [
          { header: true, cells: ['Illustrative package', 'Packed volume per kitchen', 'Volume-only count'] },
          { cells: ['Compact example', '2.5 m³', '24 kitchens'] },
          { cells: ['21-carton example above', '3.0 m³', '20 kitchens'] },
          { cells: ['Larger example', '4.0 m³', '15 kitchens'] }
        ] }),
      section('compare-container-size', 'Check alternatives before reserving equipment',
        'Add each unique carton or pallet to a packing schedule. Record outside measurements, gross weight, quantity, stacking limit, orientation and the room or phase identifier. If the shipment is palletized, count the pallet footprint and gross weight once. A carton subtotal is useful for inventory, but using it alongside the pallet total would double count the cargo.',
        'Ask the loading team to arrange the proposed cargo on a drawing or in a documented plan. Check that cartons can pass through the door without rotating restricted items, and ask whether heavy or bulky crates need a different loading sequence. Use carrier guidance for safe loading, weight distribution and bracing, and plan a practical sequence for the receiver.',
        'Must you book a full container? Compare consolidated freight, a smaller equipment option and a full container against the same destination and scope. A mixed shipment can suit some projects, but cartons going to different locations or phases may require separate labels, sorting or cross-docking. Compare those operations and costs before deciding based on volume alone.'),
      section('container-fit-approval', 'Approve the loading plan and receiving scope',
        'Check counts against the latest cabinet schedule, including replacement stock and accessories that no longer fit the original cartons. Confirm which project parties are responsible for loading, verifying freight dimensions and arranging the final appointment. Ask them to state their assumptions about container type and local transport limits in the estimate.',
        'Send the room counts, cabinet list, freight destination and any restricted dimensions during review. Share actual packing records when available and distinguish estimates from measured values. When packing or mode changes, ask for an updated plan and quote so your freight and receiving assumptions match the cargo.',
        link('/landed-cost-imported-cabinets/', 'Compare container options using landed cost'),
        link('/cabinet-import-shipping-responsibility/', 'Assign freight and receiving responsibilities'))
    ]
  },
  'landed-cost-imported-cabinets': {
    lead: 'Landed cost is the amount you pay to get imported cabinets to a named handoff. Add product, packing, freight, insurance, brokerage, applicable duties and fees, and inland delivery. Use the same handoff for every bid, enter each charge once, and have your customs broker verify estimates before you commit.',
    related: ['how-many-kitchens-fit-40ft-container', 'import-vs-domestic-cabinets-cost', 'cabinet-import-shipping-responsibility'],
    photo: loadingPhoto,
    sections: [
      section('landed-cost-build-up', 'Build a worksheet from actual quote lines',
        'For each bidder, start with the drawing revision and item schedule used for pricing. Check whether carton labels, export packaging, pallets or crates are included. Separate stock and custom items if they have different quote terms. Record the currency, how long the quote is valid and any changes that would require a fresh price, such as adding finish variants or new quantities.',
        'Then add every charge needed to get the package to the agreed handoff. If the product quote already includes freight or packing, mark that in your record and leave the duplicate line empty in the worksheet. Use the actual route and destination to check whether terminal charges, any transfer and the last mile are still with the buyer.',
        'Use the delivery appointment as the dividing line between landed cost and site costs when it matches your quote scope. Carry separately any unloading, sorting, assembly or installation charges the project still needs. When an estimate includes those services, isolate the amounts if possible so you can compare package costs and trade costs on the same basis.'),
      section('cost-example-breakdown', 'Check the total and what each unit represents',
        'The worksheet adds the product quote, packing, freight and insurance, duties and taxes, brokerage and fees, and inland delivery. It divides that total by the entered unit count. Choose a useful denominator such as identical kitchen packages or repeating rooms. A shipment that mixes kitchens, vanities and common-area cabinets needs a separate allocation if the unit types are materially different.',
        'For the $13,000 sample total above, ten identical packages average $1,300. If the same estimate assumed ten units but one is a complete mockup separate from the saleable package, agree whether to allocate it to the nine installable units or track the mockup under project development. The worksheet divides by the number supplied by the buyer.',
        'Compare a second quote at the same location. If a seller includes inland delivery, get written confirmation of the receiving address, appointment and delivery equipment. Check whether the carrier can use the site’s route and whether the crew needs a forklift or liftgate. Enter separately any confirmed charge that the seller excludes.'),
      section('customs-estimate-inputs', 'Ask the broker to price the entry',
        'Send the broker the product description, materials, country of origin, expected entry date and commercial invoice assumptions. Request the applicable HTS classification and any duties, fees or other measures that affect the entry. A short invoice description or a shipment’s departure country may be insufficient to identify the correct treatment.',
        'The U.S. International Trade Commission publishes the tariff schedule. Customs and Border Protection publishes guidance on entry and processing fees. Use them to understand the questions and keep your broker’s written estimate with the quote. Enter the rate or dollar estimate only once, and update the sheet if the purchase price, origin, classification or entry timing changes.',
        'A published tariff schedule is separate from a seller’s unit quote. For covered products, Section 232 measures and other applicable measures can affect the total. Any rate or fee used for the estimate should reflect the actual product and entry date. Keep price assumptions separate from confirmed charges so the team can explain any variance when the shipment clears.',
        reference('https://hts.usitc.gov/', 'U.S. International Trade Commission Harmonized Tariff Schedule'),
        reference('https://www.help.cbp.gov/s/article/Article-1128?language=en_US', 'U.S. Customs and Border Protection merchandise processing fee guidance'),
        link('/import-vs-domestic-cabinets-cost/#tariffs', 'Review tariff context for cabinet quotes')),
      section('freight-quote-variances', 'Keep the comparison current through release',
        'Ask how long the freight price stands and which charges are outside the quote if loading is delayed or an appointment is missed. Record every unknown rather than using zero as a forecast. A scenario with different container utilization or inland delivery charges shows which assumptions have the largest effect on the bid.',
        'Before release, record the agreed shipping rule, actual place of delivery and any fee that becomes the buyer’s responsibility. If multiple suppliers quote different boundaries, use the worksheet to compare only after each offer reaches that same point. Keep the dated estimate, packing list, broker worksheet and final charges together for future phases.',
        link('/how-many-kitchens-fit-40ft-container/', 'Check container volume and payload'),
        link('/cabinet-import-shipping-responsibility/', 'Review shipping terms and the named handoff'))
    ]
  },
  'import-vs-domestic-cabinets-cost': {
    lead: 'Compare imported and domestic cabinet packages at the same receiving point with the same drawings, hardware, finish and assembly requirements. Add every buyer-paid charge and check the approval, replacement and delivery plan for each option. Account for applicable duties on import quotes using current shipment details from your customs broker.',
    photo: productionPhoto,
    sections: [
      section('domestic-import-baseline', 'Set a comparison baseline for both bidders',
        'List every cabinet run, its approved dimensions and finish, the exposed trim and panels, the hardware and finish quantities, and any special case construction. Include repeat room counts and mark where a unit is handed. If one supplier omits toe kicks or prices a smaller assortment, keep the two bids open until the difference is priced or approved separately.',
        'Domestic sourcing can mean stocked cabinets, made-to-order cabinets produced locally, or purchased goods imported by the seller and held in U.S. stock. Identify which model the quote represents. For imported project supply, identify whether cabinets are assembled or ready to assemble and whether a specific production and factory review sequence is included.',
        'Get the same service-level detail from both suppliers. Check what drawing coordination, samples, packaging, handoff and warranty support the prices include. A product-only bid and a project package can each be useful, but the buyer has to price and organize the work the quote leaves with them.'),
      section('domestic-import-worksheet', 'Put equivalent handoffs side by side',
        'Choose a comparison point such as the receiving warehouse or jobsite. If one quote ends at a terminal, add every confirmed charge from that terminal to your destination. Keep duties, brokerage, local freight, unloading and cabinet assembly as separate lines wherever those costs fall outside the seller’s scope.',
        'Compare currency, payment timing, quoted delivery boundaries and the time each price remains valid. Confirm what happens if a finish changes after approval, a replacement part is needed, or the delivery window shifts. Make a note against any line that cannot yet be priced. Show a range for unsettled charges only when you have a basis for it.',
        'For a nine-room prototype with an uncertain repeat order, compare a quote for the prototype on its own with a quote scoped for repeat production. Separately record whether sample or engineering charges recur on later phases. For a firm multi-building release, compare consistency and replacement plans along with the package price.',
        link('/landed-cost-imported-cabinets/', 'Calculate equivalent landed costs'),
        link('/cabinet-import-shipping-responsibility/', 'Compare freight responsibilities')),
      section('domestic-import-delivery', 'Decide how timing affects the trade-off',
        'Domestic stock may be useful for a near-term installation when the matching items are confirmed and can be reserved. Domestic custom production still needs scheduling and approval. Imported project work adds packing, freight and entry stages, and may suit a repeated specification when the timeline can absorb those steps. Ask for a dated sequence into the receiving appointment.',
        'List which decision would force a change of source. An approved sample might miss the date needed for production. A stock finish may be available for the first building and unavailable for the rest. Give each condition a named decision maker and deadline. Evaluate the trade-off with the installer and purchasing lead before placing the first release.',
        'Report the possible cost of shortages separately. A replacement order can affect field labor, receiving, freight and turnover even when the replacement itself is covered. Ask how the supplier identifies the item, checks finish consistency and confirms quantity. Put the documented procedure beside the initial price comparison.',
        link('/cabinet-lead-times-builders-import-stock/', 'Plan cabinet lead times and release dates')),
      section('domestic-import-decision', 'Review the evidence before supplying a contract date',
        'Compare approved drawings and finish evidence with the bid now under review. For example, if a domestic supplier prices an available white finish and an import package quotes a project-specific paint match, identify whether the project can use either finish. Match room counts, samples and the approvals that would have to be repeated if the specification changes.',
        'Keep the revised document set and quote with the purchasing file. Include an explicit list of exclusions and the step that starts the schedule. If the job is still in design, state which assumptions apply to the preliminary quote so the field team can identify what changed when the approved package is ready.')
    ]
  },
  'cabinet-import-shipping-responsibility': {
    lead: 'A cabinet import quote should name the Incoterms® rule, version and exact handoff point. Match that rule with a written plan for freight bookings, customs clearance, insurance, unloading and shipment exceptions. Confirm who receives the cartons and who must submit the documents if anything is damaged or missing.',
    photo: loadingPhoto,
    sections: [
      section('named-place', 'Use a named port, terminal or receiving point',
        'Start with the commercial contract and write the exact location after the Incoterms® rule and version. A named port and a named jobsite define different ends to a seller’s transport obligations. For a large site, document the actual loading dock or staging point and the vehicle or appointment restrictions that affect the quoted service.',
        'Write down who chooses the carrier and which party books ocean freight, inland freight and the final delivery appointment. Confirm who pays the carrier, arranges insurance and coordinates release documents. A quote that uses the same three-letter rule as another quote may still end at a different terminal or require a separate destination service.',
        'Give the receiving supervisor a plain-language note with the site name, delivery contact, unloading party and current packing list. Identify who can sign at delivery and who handles a change to the appointment. Keep procurement and the carrier copied on the final version so the quote and receiving plan agree.',
        link('/how-many-kitchens-fit-40ft-container/', 'Estimate container space from the packing schedule')),
      section('additional-shipping-terms', 'Understand CIF and DPU alongside the common terms',
        'Under CIF, a sea or inland-waterway rule, the seller pays for carriage and obtains insurance to the named destination port. Risk normally transfers when goods are on board at the port of departure. Ask what coverage the seller arranged, whose interests are covered and who holds the documents needed for a claim.',
        'DPU delivers at the named destination after unloading. DAP and DDP deliver at the named destination with goods ready to be unloaded. Identify exactly where cargo will be unloaded and by whom, then check whether the receiving address can accommodate the proposed unloading method. For DDP, check that the seller can meet the import obligations in practice.',
        'Incoterms® address the allocation of specified costs, risk and tasks. The sales contract still needs the product specification and processes for payment, shortages, replacements and any other agreed remedies. Read the rule alongside the signed contract, quote and carrier or insurance terms.'),
      section('shipment-exception-file', 'Build a shipment exception file before delivery',
        'Ask for package counts, room and phase labels, carrier documents and any agreed photos of packing. Name the person who will reconcile the delivery against both the tracking document and the project schedule. If containers cannot be opened immediately at the site, agree a practicable inspection location and time with the appropriate parties.',
        'If there is visible damage, document the carton label, affected room or item, packaging condition and the quantity involved. Keep the carrier’s delivery record and report the issue to the named claims contact using the process and deadlines established for that shipment. Preserve evidence before disposing of packaging or attempting any repair.',
        'Differentiate an outer-carton exception from missing components inside a complete carton. When a shortage appears during unpacking, tie the record back to an item schedule and note who checks the next carton or releases a replacement. Ask procurement to maintain a single issue list shared with the supplier, receiver and installer.',
        link('/imported-cabinet-quality-qa/', 'Plan the cabinet packing and inspection record')),
      section('cabinet-shipping-budget', 'Check the budget where responsibility changes',
        'Before choosing a handoff, compare the actual service quotes from the seller, forwarder and domestic carrier. Identify work beyond the named point, including import clearance where applicable, appointment coordination, unloading, sorting and delivery to the installation area. Confirm which fees or accessorials are separate and which the quote already includes.',
        'Use the handoff to link operating responsibilities back to the cost estimate. If the schedule or routing changes, recheck who absorbs the extra handling or waiting charge under the project agreement. Maintain the approved responsibility record for every phase when destinations or delivery partners differ.',
        link('/landed-cost-imported-cabinets/', 'Compare each shipping scope at the same landed-cost point'))
    ]
  },
  'imported-cabinet-quality-qa': {
    lead: 'A pre-shipment cabinet inspection should match cabinets and packing records to approved drawings, finish samples, hardware and order quantities. Agree what will be checked, how issues will be documented and who signs the release. Give the receiving team enough detail to identify affected cartons and trace any discrepancies.',
    photo: packingPhoto,
    sections: [
      section('inspection-reference-set', 'Set up a reference set inspectors can use',
        'Keep the latest approved plans, elevations, hardware list and finish sample with the order or production packet. Give each document a revision and date, and identify who can accept differences from that record. An approval for a cabinet body does not automatically cover a front, accessory or field dimension still under review.',
        'If the project needs a prototype, list what is being checked before the review. A useful record identifies the alignment, finish, clearances or parts that were accepted, and any item that must be revised. Transfer approved changes back to the drawings so an inspector can check the repeat work without relying on notes from a conversation.',
        'Confirm any testing or certification requirements with the project team and request the actual documentation that applies to the material and scope. A visual inspection can record construction observations and compare parts with a sample. Written compliance evidence, when required, is a separate acceptance item.',
        'For regulated finished goods, EPA guidance lists 3 label details: the fabricator name, production month and year, and a TSCA Title VI compliance statement. When the rules apply, capture these details alongside the purchase record.',
        reference('https://www.epa.gov/formaldehyde/frequent-questions-regulated-stakeholders-about-implementing-formaldehyde-standards', 'EPA TSCA Title VI finished-goods labeling guidance')),
      section('check-finish-and-counts', 'Review the cabinet and the recorded count',
        'Use item identifiers on the checklist so individual cabinets, fronts and panels can be traced to rooms and approved details. Verify height and width where the plan requires them, and check locations for hardware, runners, hinges, accessories and handed components. Record the agreed tolerances or references rather than inventing them on the inspection floor.',
        'Compare visible surfaces, face alignment, finish and edge treatment with the approved sample in the agreed conditions. Operate doors and drawers where the inspection scope calls for it. Check whether a missing part belongs in the cabinet package or a separate accessory carton. Document the room, item, finish and the evidence needed to find it again.',
        'Agree the sampling method during quote review. A small sample can help surface issues, but buyers should know which quantities were checked and what additional review would follow if a defect is found. The inspection record should distinguish what was observed, what was corrected and what still needs a decision.'),
      section('document-and-authorize-release', 'Record what needs correction before packing',
        'Use an exception row with the cabinet identifier, drawing revision, expected result, observed result and action owner. Attach photos or measurements when the contract asks for them. Keep related findings together if a single drawing exception affects several rooms, but preserve individual carton or part identifiers for the receiving team.',
        'Approve repairs, replacement or other disposition against the agreed criteria. Record who checked the revised part and when the correction was completed. If the buyer accepts a documented deviation, update the review record so the receiver and installer know what to expect. Release for packing should follow the authority established for the project.',
        'Asina Global coordinates project reviews and QA requirements with its manufacturing partner. Confirm how much the team will inspect, the documentation required and the approval responsibility in the quote. The packing reference below shows the manufacturing environment; project-specific evidence follows the approved order.'),
      section('qa-receiving-handoff', 'Match packing checks to site receiving',
        'Confirm labels, carton counts and which rooms or phases ship together. A packing list can use cabinet, room and carton identifiers side by side so the receiver can locate parts without opening every package. Check how fragile fronts, loose hardware and replacement units are marked, especially if they are packed separately.',
        'Send the current packing list to the receiver before dispatch, alongside the agreed check and claims process. At handover, compare visible labels and carton counts with that record and log exceptions as the goods are unpacked. Keep final inspection and packing documents with the purchase order so the next phase starts from an accurate drawing and finish record.',
        link('/cabinet-import-shipping-responsibility/', 'Assign shipment and damage-reporting responsibilities'),
        link('/rfq-procurement-resources/', 'Specify inspection requirements in the bid request'))
    ]
  },
  'rfq-procurement-resources': {
    lead: 'Give every bidder the same project brief, drawings and room or item schedule. Name the destination, quantity, receiving date and any decisions still open. Ask for the same quote boundaries, exclusions and approval milestones so you can compare cabinet, countertop or furniture proposals and know who owns each handoff.',
    photo: packingPhoto,
    sections: [
      section('write-the-rfq-brief', 'Start with one bid brief and revision',
        'Give the RFQ a unique reference, date and response deadline. Identify who can answer questions and who will approve the quote. State the type of project, destination, first receiving date and quantities by room, floor, phase or site. List which numbers are current and which ones are planning estimates.',
        'Attach one current drawing index in the RFQ package. Mark drawings and specifications issued for pricing, and indicate any items that will change after field measurements or approvals. Send answers that affect scope to every selected bidder using the same revision so that one offer does not silently price different instructions.',
        'Name the categories you need reviewed together. If you want alternate sources, finishes or phased delivery options, ask for them as separate lines. Avoid burying alternates in the base scope: it is difficult to tell which proposal meets the original brief if those substitutions are mixed into the cabinet total.',
        'The U.S. General Services Administration publishes Standard Form 18 as a federal RFQ reference. A private cabinet bid can use a separate room schedule and checklist to capture drawing revisions, product scope, alternate pricing and who handles receiving.',
        reference('https://www.gsa.gov/reference/forms/request-for-quotation', 'GSA Standard Form 18, Request for Quotation'),
        { ...link('/assets/asina-project-rfq-checklist.txt', 'Download the project RFQ checklist'), download: true }),
      section('schedule-bid-items', 'Show enough detail for each package',
        'For cabinets, list each room or unit type, configuration, sizes where available, fronts, box construction, finish, hardware, accessories and trim. Call out handed layouts or exceptions to a standard room plan. Note whether assembled cabinets or room-level labels are required and which dimensions must be confirmed before production.',
        'For countertops, list material references, thickness, edge, backsplash, appliance and sink cutouts and surface locations. Ask who measures in the field, approves seams and cutouts, and fabricates or installs. Keep finish and surface options linked to the cabinet schedule so a later change reaches every party pricing the work.',
        'For furniture, list product types, approximate sizes, quantities, finish or upholstery requirements and any site-specific changes. If a mockup or sample is required, state what it needs to establish and who approves it. Refer to the furniture layout and site schedule rather than assuming bidders will infer quantities from a rendering.',
        link('/restaurant-franchise-furniture-packages/', 'Prepare a site-by-site furniture schedule for a franchise bid')),
      section('request-return-breakdown', 'Ask each supplier for the same breakdown',
        'Ask the bidder to quote the named receiving point and show product scope, packing, delivery, inspection and handling as included or excluded. Identify who empties the container or truck, stages the goods, installs and makes field adjustments. Any service the seller excludes still needs an owner and a price in the project budget.',
        'Require a schedule that names the trigger for drawing, sample, production and shipping dates. If dates are estimates, ask which information is needed to confirm them. Request a description of the QA and exception process. On a repeat project, ask whether each phase has a separate pricing, release and carton schedule.',
        'Return questions or requested changes in a written list. Ask each supplier to name the drawing revision it priced and disclose any assumptions about quantities, handing, finish substitutions, carton protection or shipping mode. Track responses against the same room or item numbers so open issues can be resolved without rewriting the entire package.',
        link('/how-to-choose-wholesale-cabinet-supplier/', 'Compare wholesale cabinet bids against one scope')),
      section('send-project-review', 'Move from initial review to detailed bid documents',
        'Start the Asina Global review with the project category, destination, approximate quantities and desired milestone. Keep plans, drawings or specifications ready for follow-up by email after the initial fit review. Record the latest version and confirm who will send revisions as site or design information changes.',
        'Before releasing a purchase order, reconcile the accepted quote against the drawing index, exclusions and included items. Send the confirmed scope and handoffs to the supplier, procurement lead, site receiver and installer. Keep available any relevant assembly, carton or quality details the receiver will need before unloading.',
        link('/project-review/', 'Open the project review form'))
    ]
  }
};

const buyerQuestions = {
  'how-to-choose-wholesale-cabinet-supplier': section('supplier-buyer-questions', 'Questions to resolve before choosing a supplier',
    'Does wholesale mean a lower price for every order? A wholesale quote describes the supplier’s sales channel or terms. Compare the actual quantity, specification and named handoff. For a small order, assembly or pickup can change total costs. For repeat work, check whether the quoted services include the submittal, inspection and packaging the team needs.',
    'How do I test a supplier on the first order? Pick a representative room with the same construction and finish required for subsequent releases. Ask the supplier to walk through the drawings, samples and receiving labels. Record the steps and any extra charges before deciding whether the first package is a reliable baseline for future buildings.'),
  'cabinet-lead-times-builders-import-stock': section('cabinet-schedule-buffer', 'Protect the date without storing cabinets too early',
    'Choose a realistic buffer with the installer and receiving team. A buffer is useful when inventory must be checked, components need to be moved to separate buildings or certain pieces depend on site measurements. Set the cabinet receiving date to protect installation while avoiding storage before the site has suitable access and conditions.',
    'If delivery starts before all rooms are ready, distinguish early-stage items from complete installable packages. Identify where each group will wait and who verifies that the cartons are intact and accounted for. A phase plan should also say who approves the backorder, whether it affects another release and how the revised cabinet milestone reaches the general contractor.',
    'Treat an unconfirmed date as an assumption on the schedule. Keep its source and last update next to the milestone so an old supplier estimate is easy to spot when the team compares it against current site readiness.'),
  'how-many-kitchens-fit-40ft-container': section('container-load-inputs', 'Why kitchen count is more useful with a packing schedule',
    'What does the number of cabinets in a kitchen tell you? It gives the planner an inventory target, but it cannot account for carton size and gross weight. Ten pieces with large panels may need more space than fifteen smaller cabinet boxes. Confirm how many shipping packages the supplier uses for one complete layout before dividing by the equipment capacity.',
    'What if your vendor does not have measured cartons yet? Ask for a preliminary estimate with each assumption clearly identified, including assembled versus flat-packed and whether countertops travel with the cabinets. Keep it separate from the confirmed packing list and update the booking review once actual carton dimensions and weights are available.'),
  'landed-cost-imported-cabinets': section('landed-cost-compare-faq', 'Resolve differences before using the landed price',
    'Do all duty and fee estimates use the same value? Ask the broker what value applies to each charge rather than assuming the entire freight-and-product subtotal is the base. Keep a dated note of the method used. This makes it easier to reconstruct the calculation if the project compares alternative package sizes or changes the expected entry date.',
    'Is landed cost the amount it takes to finish the room? It covers getting the package to your chosen handoff. To compare fully installed options, add the separate project costs for storage, assembly, installation and replacement contingencies consistently across every bid. Keep those costs visible outside the calculator so the handoff assumptions stay clear.'),
  'cabinet-import-shipping-responsibility': section('shipping-buyer-questions', 'Questions to settle before accepting delivery terms',
    'Does paying for freight mean a seller carries the risk through arrival? A CIF quote can include carriage and insurance to the named port, while the risk transfer occurs when cargo is on board at origin. Read the named rule and coverage together and ask who has the carrier or insurance documents if the shipment needs a claim.',
    'Who checks the goods when the carrier cannot wait? Agree where and when visible damage, carton counts and concealed issues can be checked. Give the receiver the original packing record, a contact for shipment exceptions and the insurance or carrier procedure that applies to that shipment. Make sure the delivery plan gives them access to that information before unloading.'),
  'imported-cabinet-quality-qa': section('cabinet-qa-buyer-questions', 'Questions buyers should resolve before inspection',
    'Who approves the appearance of a finish? Use the written approval responsibility and the accepted sample. If a part differs and the acceptability is uncertain, record its item ID, lighting conditions and observations. Give the designated approver the opportunity to decide whether the part should be retained, reworked or replaced before the order moves to packing.',
    'What should an inspector do if drawings disagree? Freeze the affected item’s disposition while procurement or design checks the active revision. Record which sources disagree and whether the issue affects only a single room or the whole run. Any decision must make its way back into the controlled drawings or finish schedule so the next inspection checks the same requirement.',
    'Which parts need additional care? Long finished trim, decorative fronts and unevenly shaped panels can have different packaging requirements from a standard case. Agree the limits and handling marks with the factory and receiver, and ask which cartons need particular orientation or protection while stored at the destination.',
    'Can buyers review evidence after shipping? Agree on what will be sent and when. A dated inspection summary, approved exceptions and a final packing record can help with delivery checks. Keep them together so the receiver knows which conditions were observed at origin and which were first reported at the site.'),
  'rfq-procurement-resources': section('cabinet-rfq-buyer-questions', 'Questions to answer before issuing the bid',
    'Can an RFQ proceed before every finish is chosen? Yes, use finish direction as a clearly labeled assumption and tell bidders which samples will be reviewed next. If the allowance affects schedule or price, ask when the final selection is needed. If several finishes are genuinely possible, request them as separately priced options so the design team can see the trade-off.',
    'Should a generic specification cover all rooms? Use the shared specification for recurring details, then attach a room schedule for exceptions. A single accessible vanity, mirrored kitchen or unusual panel may affect drawings, packaging and cost. Give each exception a room and drawing reference so bidders price the same quantity.',
    'What should stay open until field verification? List the dimensions or fit conditions that depend on the installed base, site access or final measurements. Name the trade that verifies each condition and the document that needs to be approved before release. An early quote should identify those items as dependencies.',
    'When should you send drawings? Keep the first inquiry concise and share detailed files through the agreed channel after the scope review. If a project is sending revised drawings to multiple bidders, include a short change list and request confirmation of the revision each bidder used.')
};

export function normalizeImportEntry(entry) {
  const content = guides[entry.slug];
  if (!content) return entry;
  const { lead, related = [], photo, sections } = content;
  const retainedSections = {
    'how-many-kitchens-fit-40ft-container': [1],
    'landed-cost-imported-cabinets': [2],
    'import-vs-domestic-cabinets-cost': [1, 2],
    'cabinet-import-shipping-responsibility': [0]
  }[entry.slug] || [];
  const originals = retainedSections.map(index => entry.sections[index]);
  const firstSection = { ...sections[0], visuals: [photo] };
  return {
    ...entry,
    lead,
    related: [...new Set([...related, ...(entry.related || []), 'import-planning'])],
    sections: [
      firstSection,
      ...originals,
      ...sections.slice(1),
      ...(buyerQuestions[entry.slug] ? [buyerQuestions[entry.slug]] : [])
    ].map((guideSection, index, allSections) => index === allSections.length - 1 ? {
      ...guideSection,
      blocks: [...guideSection.blocks, link('/project-supply-importer-resources/', 'Import cost, timing and shipping guide')]
    } : guideSection)
  };
}
