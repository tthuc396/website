import { marketGuideContent, quartzGuideEntry } from './market-guide-content.js';
import { normalizeImportEntry } from './import-guide-consolidation.js';

const lists = (items) => ({ type: 'list', items });
const paragraph = text => ({ type: 'paragraph', text });
const link = (href, label) => ({ type: 'link', href, label });
const references = items => ({ type: 'references', items: items.map(([url, label]) => ({ url, label })) });
const table = (headings, rows) => ({ type: 'table', rows: [{ header: true, cells: headings }, ...rows.map(cells => ({ cells }))] });
const section = (title, text, items) => ({
  title,
  blocks: [{ type: 'paragraph', text }, ...(items ? [lists(items)] : [])]
});

const entries = [
  {
    slug: 'cabinet-lead-times-builders-import-stock',
    hub: 'import-planning',
    topic: 'lead-times',
    title: 'Cabinet lead times for builders',
    description: 'Compare stock and import cabinet schedules, from design approval to site delivery, and see what builders can confirm before setting an install date.',
    lead: 'Start with the date cabinets must be received, then work backward through delivery, freight, packing, production, sample approval, and drawings. Ask each supplier for the schedule that applies to your order.',
    sections: [
      section('Compare the same milestones', 'A stock estimate often starts with a released order and assumes the specified items are available. A project import estimate may start after drawings, finishes, and a sample are approved. Ask what starts the clock and whether the quoted date is departure, arrival, or delivery.'),
      section('Build the schedule backward', 'Separate each handoff so you can see which decisions can move in parallel and which approvals hold the order. Keep approximate dates and supplier commitments distinct in the project schedule.', [
        'Site: confirm receiving access, staging, floor readiness, and the installation sequence.',
        'Freight: ask about pickup, sailing, customs clearance, delivery appointments, and the party responsible for each step.',
        'Factory: confirm drawing approval, sample review, production, inspection, and packing milestones.',
        'Release: agree how to log quantities, finishes, revisions, and approvals.'
      ]),
      {
        title: 'Plan repeat rooms in phases',
        blocks: [
          paragraph('Use a representative unit to review repeated cabinet layouts. Give each phase a target receiving date and an approval owner. Log handed layouts and finish exceptions separately.'),
          table(['Confirm by', 'Record for each phase'], [
            ['Before order release', 'Design and finish approvals, quantities, and drawing revision.'],
            ['Before dispatch', 'Quality sign-off, packing list, carrier booking, and carton labels.'],
            ['Before receiving', 'Receiving appointment, site readiness, and who checks for shortages.']
          ])
        ]
      },
      section('What to bring to a schedule review', 'Send the destination, target receiving dates, room or unit schedule, drawing revision, and the selections still open. Ask for a timeline with assumptions, dependencies, and phase boundaries before treating any date as a commitment.')
    ]
  },
  {
    slug: 'how-many-kitchens-fit-40ft-container',
    hub: 'import-planning',
    topic: 'container-economics',
    title: 'How many kitchens fit in a 40ft container?',
    seoTitle: 'How Many Kitchens Fit in a 40ft Container?',
    description: 'Estimate kitchens per 40ft high-cube container with a worked volume and weight example and a cited Maersk capacity. Confirm the load plan with your forwarder.',
    lead: 'Start with packed dimensions and weights for each carton or pallet. The number of kitchens depends on those measurements, the cabinet mix, packaging, and how the carrier can safely load the equipment.',
    sections: [
      section('Collect packed measurements', 'A cabinet’s installed dimensions cannot tell you how it ships. Ask for the external carton or pallet length, width, height, and gross weight. Confirm whether cabinets travel assembled or flat-packed and keep fronts, panels, hardware, and accessories on the list.'),
      {
        title: 'Build a first-pass volume check',
        blocks: [
          paragraph('List each distinct carton or pallet on its own row. Use meters for dimensions and kilograms for weight. Count each shipping package once.'),
          table(['Packing list input', 'First-pass calculation'], [
            ['Outside dimensions and quantity', 'Length × width × height × package count = packed volume in m³.'],
            ['Gross package weight and quantity', 'Gross weight × package count = row weight in kg.'],
            ['Totals and equipment limits', 'Add each column. Compare volume and weight separately with the usable space and payload confirmed for your equipment.']
          ]),
          paragraph('For identical kitchen packages, dividing usable volume by packed volume per kitchen gives a volume-only upper bound. Check gross weight separately, then have the forwarder confirm the actual load plan.')
        ]
      },
      section('Ask for a load plan before booking', 'A volume comparison is an early screen. Ask the forwarder to check the door opening, stack limits, pallet footprint, weight distribution, bracing, and unload sequence. Include all cartons needed for each unit so the crew can match received boxes to the unit schedule.', [
        'Mark fragile or non-stackable packages and oversize pieces.',
        'Identify crates sharing the container and confirm handling requirements.',
        'Confirm labeling by room, unit, and phase with the packing team.'
      ]),
      section('Send the documents needed for a fit review', 'Share the cabinet schedule, repeat-unit count, options that change the box count, pack dimensions if available, and destination. Confirm the actual equipment and load plan before you rely on a kitchen count.')
    ]
  },
  {
    slug: 'commercial-cabinet-countertop-supply-florida',
    hub: 'commercial-supply',
    topic: 'commercial-mixed',
    title: 'Commercial cabinet and countertop supply in Florida',
    seoTitle: 'Florida Commercial Cabinets & Countertops',
    description: 'Prepare a coordinated cabinet and countertop review for a Florida commercial project, from room schedules and selections to receiving and trade handoffs.',
    lead: 'Use one room schedule to coordinate cabinet layouts with surface selections. Confirm measurements, fabrication inputs, delivery, and installation responsibilities before releasing either scope.',
    sections: [
      section('Review cabinets and surfaces together', 'Start with cabinet runs and fixture locations. Pair each run with the intended surface family, edge, backsplash, sink or appliance cutouts, and finish references. Identify rooms where site measurements or approvals are still pending.'),
      section('Keep a package schedule by site and room', 'Show the quantity and drawing revision for each repeat layout. Identify handed rooms, finish variants, hardware options, and nonstandard items as exceptions. Use the same references on cabinet and countertop documents to avoid ambiguity during review.'),
      section('Agree who approves and receives each scope', 'Put shop drawing approval, mockup acceptance, field measurements, fabrication release, freight, unloading, and installation on your responsibility list. Confirm the scope of each service with the party responsible before the project quote is approved.'),
      section('Prepare for a project review', 'Share the Florida project location, room or site count, drawing status, desired material direction, receiving dates, and the party coordinating trades. Include cabinet layouts and countertop requirements in the same request so gaps can be identified early.')
    ]
  },
  {
    slug: 'how-to-choose-wholesale-cabinet-supplier',
    hub: 'commercial-supply',
    topic: 'supplier-comparison',
    title: 'How to choose a wholesale cabinet supplier',
    description: 'Compare wholesale cabinet suppliers on the same drawings, finishes, quote scope, quality checks and receiving plan before you approve a cabinet package.',
    lead: 'Start with a shared cabinet schedule and a list of responsibilities. Ask each supplier to price the same scope and explain how it handles approvals, quality checks, receiving, and exceptions.',
    sections: [
      section('Match the supply model to the job', 'For a small, urgent job, ask stock suppliers what is available in the exact specification and how replacements are handled. For repeat rooms or custom work, look for drawing review, a sample approval path, package labeling, and a documented phase plan.'),
      section('Compare quote boundaries', 'Record cabinet box construction, door profiles, finishes, hardware, panels, trim, assembly, packaging, destination, and freight terms. List each exclusion so the comparison reflects work the buyer or another trade still needs to arrange.'),
      section('Ask for tangible quality checkpoints', 'Request the submittal sequence, sample or mockup record, inspection checkpoints, and packing list format. Ask how the supplier records corrections, missing pieces, finish variation, and any parts the project needs to reorder after receiving.'),
      section('Start with the same questions', 'Give each supplier the latest drawings, quantities, finish schedule, target receiving date, and decision makers. Compare the responses at the same level of detail, then record the commitments and unresolved assumptions before approving a package.')
    ]
  },
  {
    slug: 'wholesale-cabinet-supply-for-dealers',
    hub: 'multi-unit-supply',
    topic: 'dealer-supply',
    title: 'Wholesale cabinet supply for Florida dealers',
    description: 'Build a repeatable cabinet package review for a dealership, with finish references, submittals, order quantities, cartons, and receiving requirements.',
    lead: 'Prepare the first program with a repeatable cabinet schedule, finish references, and an approval owner. Decide how the dealer and supplier will handle quote updates and receiving before repeating the order.',
    sections: [
      section('Scope one representative order', 'Use a cabinet plan or item schedule with quantities, sizes, finishes, hardware, and revisions. Mark items that are standard to the program and exceptions that need separate approval. Include the destination and the point of contact for receiving.'),
      section('Document what can repeat', 'Keep accepted finishes and samples tied to their catalog references and the approved drawing set. Make substitutions and revisions visible on subsequent orders so the specification can be reviewed before production.'),
      section('Confirm minimums, stock and order roles', 'Ask whether the quote uses available stock or production to order, which minimum quantities apply by item and release, and how replacement orders are handled. During project review, record the agreed terms and who approves changes, places releases, and handles shortages or damage.'),
      section('Review packing before release', 'Agree on carton labels, room allocations, and how to identify special parts. Ask for the packing list and any project-specific quality records before the order is released so the receiving crew can check what arrived.')
    ]
  },
  {
    slug: 'landed-cost-imported-cabinets',
    hub: 'import-planning',
    topic: 'landed-cost',
    title: 'Landed cost calculator for imported cabinets',
    seoTitle: 'Landed Cost Calculator for Imported Cabinets',
    description: 'Estimate landed cost for imported cabinets: enter product, freight, duties, brokerage, port fees and inland delivery to see a total and per-unit average.',
    lead: 'Add the product and every separate charge required to reach the named handoff. Enter your own quote and broker estimates in USD. Confirm customs treatment and final charges with the parties responsible.',
    calculator: true,
    sections: [
      section('Use one shared handoff', 'Write down where each quoted service stops, such as a port terminal, warehouse, or project site. Compare costs through the same handoff, then record any installation or project expenses separately so receiving and labor scope remain clear.'),
      section('Count each included charge once', 'Review packing, insurance, freight, customs brokerage, duties, port charges, and inland delivery. A quoted product or freight value may already include one or more of these charges. Leave anything already included blank in the calculator.'),
      section('Work through an illustrative example', 'With hypothetical inputs of $10,000 for product, $1,500 for freight and insurance, $800 for duties and taxes, $200 for brokerage and port fees, and $500 for inland delivery, the worksheet total is $13,000. For 10 equal units the average is $1,300. These sample values illustrate the calculation only.'),
      section('Check what remains open', 'Ask the broker to confirm classification, origin, entry date, valuation, and any duties and taxes applicable to the shipment. Ask the carrier or forwarder which fees and accessorials are included. Record unknown charges before comparing or approving quotes.')
    ]
  },
  {
    slug: 'orlando-commercial-project-supply',
    hub: 'commercial-supply',
    topic: 'orlando',
    title: 'Commercial cabinet, countertop and furniture supply for Orlando',
    seoTitle: 'Orlando Wholesale Cabinets & Countertops',
    description: 'Plan an Orlando-area commercial project with cabinetry, countertops and furniture: site lists, receiving, approvals and quartz countertop planning.',
    lead: 'Start with the site, use, quantities, and category needs. Share which cabinetry, countertops, or furniture items should be reviewed together so the project team can scope the package and the receiving plan.',
    sections: [
      section('Build the room and site list', 'Group similar rooms or sites on one sheet. Capture cabinet runs, surfaces, furniture items, or fixtures required for each group. Mark differences in floor plans, finish schedules, brand requirements, and target opening or turnover dates.'),
      section('Plan access and receiving', 'Identify the destination, delivery contact, vehicle access, staging space, and any scheduled receiving windows. Discuss boxing and labels if deliveries must be divided by site, room, floor, or phase.'),
      section('Set approval and trade boundaries', 'Confirm who approves drawings and material selections, who supplies field dimensions, and who receives and installs each package. Identify any site details that must be resolved before fabrication or furniture production can move forward.'),
      section('Commercial quartz countertop planning', 'For restaurant counters, multifamily vanities, and other commercial spaces, identify the intended quartz material reference and the expected use. List edge and backsplash requirements, cutouts, seams, field measurements, and the trade responsible for fabrication and installation. Include the surface schedule with the cabinetry drawings so the boundaries of each quote are clear.'),
      section('Send the essentials for review', 'Include an approximate site or room count, locations around Orlando or Central Florida, selected categories, drawing status, and target timing. Bring the latest plans to the follow-up once the project team determines what is needed.')
    ]
  },
  {
    slug: 'import-vs-domestic-cabinets-cost',
    hub: 'import-planning',
    topic: 'import-vs-domestic',
    title: 'Import vs. domestic cabinet costs',
    description: 'Compare imported and domestic cabinet quotes using the same specification and destination. Review landed cost, timing, and applicable tariff checks.',
    lead: 'Compare both bids at the same delivery point and against the same cabinet specification. Include approvals, freight, duties where applicable, receiving, assembly, and installation before deciding which quote costs less.',
    related: ['landed-cost-imported-cabinets', 'cabinet-lead-times-builders-import-stock', 'cabinet-import-shipping-responsibility'],
    sections: [
      section('Start with an equivalent specification', 'Align the latest drawings, quantities, box construction, finish schedule, hardware, assembly state, tolerances, and excluded items. Check whether a local supplier quotes from available stock or starts production after release. Ask the same question about an import program.'),
      {
        title: 'Compare costs at the same handoff',
        blocks: [
          paragraph('Put both options on one worksheet and distinguish included charges from assumptions. If a vendor already includes an item in its price, count it only once.'),
          { type: 'table', rows: [
            { header: true, cells: ['Quote line', 'Domestic path', 'Import path'] },
            { cells: ['Product and packing', 'Verify configuration, stock, assembly, cartons and exclusions.', 'Verify the same items, plus export packing and carton schedules.'] },
            { cells: ['Delivery', 'Confirm local freight, appointments, staging and unloading.', 'Check ocean and inland freight, terminal handling, insurance and unloading.'] },
            { cells: ['Border costs', 'Ask whether duty is already reflected in the domestic quote.', 'Verify brokerage, classification, duties and responsibility with a broker.'] },
            { cells: ['Site costs', 'Price staging, assembly and installation separately where needed.', 'Apply the same site scope and compare coordination by phase.'] }
          ] },
          link('/landed-cost-imported-cabinets/', 'Use the cabinet landed-cost calculator')
        ]
      },
      {
        id: 'tariffs',
        title: 'Tariffs on imported cabinets',
        blocks: [
          paragraph('Source check: December 11, 2026. Proclamation 11000 schedules the Section 232 duty on covered wood kitchen cabinets, vanities and their parts to rise from 25% to 50% on January 1, 2027, subject to applicable country agreements. The rate depends on when goods are entered or withdrawn from warehouse for consumption. Confirm the rate for the specific entry with a customs broker.'),
          paragraph('Section 301 is a separate measure. For a specific shipment, confirm the HTS classification, country of origin, expected entry date, and applicable measures with the customs broker before quoting or releasing the order.'),
          references([
            ['https://www.govinfo.gov/content/pkg/FR-2025-10-06/pdf/2025-19482.pdf', 'Proclamation 10976 (GovInfo PDF)'],
            ['https://www.govinfo.gov/content/pkg/FR-2026-01-09/html/2026-00327.htm', 'Proclamation 11000 (GovInfo text)'],
            ['https://ustr.gov/issue-areas/enforcement/section-301-investigations/search', 'USTR Section 301 product search']
          ])
        ]
      },
      section('Compare timing and replacement support', 'List approval, availability, production, freight, receiving and replacement responsibilities. A quote may begin its timing estimate at order, drawing approval, or another milestone. Record the trigger and who can confirm each date before comparing schedules.')
    ]
  },
  {
    slug: 'multifamily-cabinet-countertop-supply-florida',
    hub: 'multi-unit-supply',
    topic: 'multifamily-supply',
    title: 'Multifamily cabinet and countertop supply in Florida',
    seoTitle: 'Florida Multifamily Cabinets & Countertops',
    description: 'Prepare a Florida multifamily cabinet and countertop bid using unit types, repeat layouts, finish schedules, phases, receiving plans and a clear handoff.',
    lead: 'Start with a unit-type count and a representative approved layout for each type. Share handed plans, finish exceptions, countertop requirements and release phases so the supplier can scope a package for review.',
    related: ['commercial-cabinet-countertop-supply-florida', 'rfq-procurement-resources'],
    sections: [
      section('Set up a unit-type worksheet', 'Give every kitchen, vanity, amenity space or other cabinet run an ID. List the number of units sharing each layout, the revision, finish, hardware and countertop direction. Log accessible or handed units separately wherever a configuration differs.', [
        'Identify the approved prototype or mockup per repeated layout.',
        'Count shared parts and exception parts separately.',
        'Record which countertop measurements and cutouts depend on field verification.'
      ]),
      section('Choose assembled or ready-to-assemble by phase', 'Ask for comparable packed dimensions and handling needs. Assembled cabinetry may change storage volume, unloading requirements and site labor. Ready-to-assemble packages require a place and time for assembly plus a plan for hardware, inspection and incomplete cartons. Compare both using the same handoff and labor scope.'),
      section('Match releases to building readiness', 'List units by building, floor and expected turnover. Confirm which rooms must arrive together, what the staging area can receive, and who tracks carton counts and exceptions. Confirm quantities, shipment plans and delivery timing during project review.'),
      {
        title: 'Send a multifamily bid request',
        blocks: [
          paragraph('Include the project location, phase dates, unit counts by type, cabinet and surface scope, and the responsible procurement contact. Flag estimates and open fields. Drawing transfer follows the initial review.'),
          link('/rfq-procurement-resources/', 'Use the project bid checklist'),
          link('/project-review/', 'Start a project review')
        ]
      }
    ]
  },
  {
    slug: 'cabinet-import-shipping-responsibility',
    hub: 'import-planning',
    topic: 'shipping-responsibility',
    title: 'Cabinet import shipping responsibility',
    description: 'Compare FOB, DAP and DDP handoffs for cabinet imports. Assign freight, clearance, receiving and damage-reporting roles before signing a supply agreement.',
    lead: 'Write the trade rule, version and named handoff in the agreement. Confirm who arranges freight, clears goods, insures cargo, receives cartons, and raises damage claims before a cabinet order ships.',
    related: ['landed-cost-imported-cabinets', 'imported-cabinet-quality-qa'],
    sections: [
      {
        title: 'Compare FOB, DAP and DDP',
        blocks: [
          paragraph('Under Incoterms® 2020, FOB applies to sea or inland-waterway transport. The seller delivers and risk transfers once the goods are on board at the named shipment port. Ask the forwarder whether FCA is better suited when a container is handed to a carrier before loading.'),
          paragraph('DAP and DDP use a named destination. Under DAP the buyer handles import clearance. Under DDP the seller handles import clearance and duties. Confirm the precise delivery point and unloading arrangements in the quote.'),
          references([
            ['https://iccwbo.org/business-solutions/incoterms-rules/', 'ICC Incoterms® rules'],
            ['https://academy.iccwbo.org/incoterms/article/place-of-delivery-risk-transfer-global-trade-contracts/', 'ICC guide to delivery and risk transfer']
          ])
        ]
      },
      section('Assign each handoff before release', 'Write down who books freight, handles customs, obtains insurance, schedules the delivery window, supplies unloading labor and signs for the shipment. Include the named location and the point where the receiver can inspect cartons.'),
      section('Prepare for shortage and damage reporting', 'Give the receiving team the packing list and room or unit references. At delivery, reconcile quantities, record visible exceptions, and save photos of labels and packaging. Follow the carrier, insurer and contract procedures for notices, evidence and deadlines.'),
      section('Keep supply and installation responsibilities clear', 'Share the destination, packing requirements, schedule and trade responsibilities during project review. Confirm who unloads, moves the goods on-site, assembles cabinet parts, and installs each component. Terms and scope are confirmed for the approved project.')
    ]
  },
  {
    slug: 'imported-cabinet-quality-qa',
    hub: 'manufacturing-quality',
    topic: 'imported-quality',
    title: 'Pre-shipment quality checks for imported cabinets',
    seoTitle: 'Imported Cabinet Pre-Shipment Quality Checks',
    description: 'Build a pre-shipment inspection checklist for imported cabinets from approved drawings, finish samples and hardware, with packing checks and documented fixes.',
    lead: 'Use the approved drawings, finish sample and hardware schedule to define the inspection checklist before production. Record discrepancies against the specification and agree who releases the order for packing.',
    related: ['cabinet-import-shipping-responsibility', 'cabinet-lead-times-builders-import-stock'],
    sections: [
      section('Set a baseline and record revisions', 'Keep approved drawings, samples, material references and hardware identifiers together. Mark tolerances and sampling requirements in the project specification. Define who accepts appearance variation and what needs a replacement or correction.'),
      section('Review construction, finish and fit', 'Compare selected cabinets and parts with the approved schedule. Record item identifiers and take photographs where the project calls for them.', [
        'Check layout, handed parts, openings, hardware and accessory placement.',
        'Compare finish references, edge treatment, face alignment and visible surfaces.',
        'Review drawer and door movement, fastening and missing components.',
        'Log exceptions against the agreed criteria and confirm corrective action before release.'
      ]),
      section('Check packing against the receiving plan', 'Match package counts, labels and room identifiers against the packing list. Identify fragile items and required handling. Ask for the records your receiver needs to reconcile the shipment, and confirm who resolves differences.'),
      section('Confirm the scope of inspection', 'Asina Global coordinates the project review and QA requirements with its manufacturing partner. Confirm sampling, checks, documentation and sign-off responsibilities for the approved project.')
    ]
  },
  {
    slug: 'restaurant-franchise-furniture-packages',
    hub: 'furniture-packages',
    topic: 'restaurant-furniture',
    title: 'Restaurant franchise furniture rollout planning',
    seoTitle: 'Restaurant Franchise Furniture Rollouts',
    description: 'Plan restaurant furniture packages by location, approved specification, mockup, delivery phase, and receiving responsibility. Prepare a quote request.',
    lead: 'Create a furniture schedule for a representative store, then list what repeats and what changes at each location. Confirm mockup approval, production release, packing, and site receiving for each phase.',
    related: ['orlando-commercial-project-supply', 'rfq-procurement-resources'],
    sections: [
      section('Create a store-by-store schedule', 'List each location, opening or renovation date and planned furniture quantities. Distinguish standard items from site-specific dimensions and finish exceptions. Identify who interprets brand standards and approves changes.'),
      section('Set a representative approval', 'Decide which upholstery, finishes, materials or furniture details need a sample or mockup. Document the acceptance criteria, drawing revision and approval owner before a release. Coordinate trade requirements for fixed pieces and movable items separately.'),
      section('Plan the rollout milestones', 'Work backward from each site’s receiving date through dispatch, packing review, production, mockup, drawing and specification approval. Keep site access, staging, assembly, and inspection responsibilities in the schedule.', [
        'Group releases by project phase and confirm affected site schedules.',
        'Agree how packaging and carton labels identify site and item.',
        'Record who checks quantities at delivery and how exceptions are reported.'
      ]),
      section('Request timing and minimums for the actual package', 'Share item schedules, materials, approximate quantities by location and phase, and target dates. Minimums, pricing and lead times depend on the approved scope and are confirmed during project review.')
    ]
  },
  {
    slug: 'rfq-procurement-resources',
    hub: 'project-review',
    topic: 'procurement-rfq',
    title: 'Cabinet and countertop RFQ checklist',
    description: 'Prepare a cabinet, countertop or furniture bid request with project location, quantities, specifications, target timing and approval responsibilities.',
    lead: 'Start the RFQ with the project category, destination, approximate scope, and target timing. Use one shared schedule to request comparable cabinet, countertop or furniture quotes.',
    related: ['multifamily-cabinet-countertop-supply-florida', 'how-to-choose-wholesale-cabinet-supplier'],
    sections: [
      section('Set up a common scope for each bidder', 'List quantities by room or location, the plan revision, finish direction and equipment or accessory requirements. Mark estimated values clearly. Include alternates as separate lines so bids can be reviewed against the same request.'),
      section('Add category details where available', 'For cabinetry, indicate the room program, cabinet layout, fronts, hardware and finish references. For countertops, note surface, edge, backsplash, cutouts and responsibility for field measurements. For furniture, list item references, approximate dimensions, quantities and site-specific changes.'),
      section('Ask bidders to separate their assumptions', 'Request pricing for the same receiving point, disclose exclusions and identify who manages approvals, packing, freight, unloading and installation. Ask bidders to identify the date or approval that triggers each schedule estimate.'),
      {
        title: 'Start the bid review',
        blocks: [
          paragraph('Send the short scope summary first. Keep drawings and project files on hand for a follow-up. Include the procurement lead, project location and requested review timing.'),
          link('/project-review/', 'Start a project review')
        ]
      }
    ]
  }
];

const historicalAuthors = {
  'cabinet-import-shipping-responsibility': 'Chuck Tran',
  'cabinet-lead-times-builders-import-stock': 'Chuck Tran',
  'commercial-cabinet-countertop-supply-florida': 'Kim Nguyen',
  'how-many-kitchens-fit-40ft-container': 'Chuck Tran',
  'how-to-choose-wholesale-cabinet-supplier': 'Chuck Tran',
  'imported-cabinet-quality-qa': 'Chuck Tran',
  'landed-cost-imported-cabinets': 'Chuck Tran',
  'rfq-procurement-resources': 'Chuck Tran',
  'wholesale-cabinet-supply-for-dealers': 'Chuck Tran',
};

export const restoredGuides = [...entries, quartzGuideEntry]
  .map(normalizeImportEntry)
  .map(entry => ({ ...entry, ...marketGuideContent[entry.slug] }))
  .map(({ slug, hub, topic, title, seoTitle, description, lead, sections, calculator, related = [] }) => ({
  id: slug,
  path: `/${slug}/`,
  label: title,
  title: `${seoTitle || title} | Asina Global`,
  visibleTitle: title,
  category: {
    'import-planning': 'Buyer planning',
    'multi-unit-supply': 'Cabinet supply',
    'manufacturing-quality': 'Process, quality & delivery',
    'furniture-packages': 'Furniture packages',
    'project-review': 'Project review',
    'commercial-supply': 'Florida & commercial supply'
  }[hub],
  description,
  lead,
  hub,
  topic,
  calculator,
  author: historicalAuthors[slug],
  reviewedDate: ['landed-cost-imported-cabinets', 'cabinet-import-shipping-responsibility'].includes(slug)
    ? '2026-12-10'
    : '2026-12-11',
  keywords: [],
  related: [hub, ...related].map(id => ({ id })),
  articles: [{ id: topic, visibleTitle: sections[0].title, label: title, description: '', keywords: [], sections }]
}));
