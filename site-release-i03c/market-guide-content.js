const paragraph = text => ({ type: 'paragraph', text });
const link = (href, label) => ({ type: 'link', href, label });
const source = (url, label) => ({ type: 'references', items: [{ url, label }] });
const diningStandard = source('https://www.access-board.gov/guidelines-and-standards/buildings-and-sites/about-the-ada-standards/ada-standards/', 'U.S. Access Board ADA Standards, sections 226 and 902');
const specificationTable = (headings, rows) => ({
  type: 'table',
  rows: [{ header: true, cells: headings }, ...rows.map(cells => ({ cells }))]
});
const section = (title, ...blocks) => ({
  title,
  blocks: blocks.map(block => typeof block === 'string' ? paragraph(block) : block)
});
const visual = (item, image, alt, caption) => ({
  ...item,
  visuals: [{ image: 'assets/' + image, alt, caption }]
});

export const marketGuideContent = {
  'commercial-cabinet-countertop-supply-florida': {
    lead: 'Use one room schedule to coordinate commercial cabinetry and countertops in Florida. Give each run a cabinet specification, surface direction and approval owner. Before releasing either package, confirm who supplies field measurements, approves fabrication, receives the shipment and installs each scope. Price unresolved interfaces as named allowances or alternates.',
    related: ['orlando-commercial-project-supply', 'multifamily-cabinet-countertop-supply-florida', 'quartz-countertops-wholesale-florida', 'rfq-procurement-resources', 'manufacturing-quality'],
    sections: [
      section('Set a common basis for cabinet and surface quotes',
        'Start with the latest floor plan, elevations and equipment schedule. Give every cabinet run an identifier and use that same reference on the countertop schedule. The cabinet line can carry the box construction, front profile, finish, hardware and fillers. The surface line can carry the material family, approximate area, edge, cutouts, backsplash and the party responsible for field dimensions.',
        'Keep the packet small enough to use at a bid review. For each run, the team should be able to see what changed since the previous revision, who needs to respond and whether the change affects both trades. A sink moved along a reception counter can change cabinet openings, support and cutout position. Flag it across the package instead of burying it in a drawing note.'),
      section('Separate repeated rooms from field exceptions',
        'Make a row for each repeated room type and a second row for every meaningful exception. A type repeated across several sites can use one approval reference, but a handed sink location, damaged wall or plumbing chase may require a different cabinet and countertop plan. Record how many rooms follow the standard drawing and how many use each exception. The count should total back to the room list.',
        'Avoid carrying unfinished quantities as though they were approved. Identify missing dimensions, tentative appliances, owner-furnished equipment and design alternates. A square-foot allowance can help procurement compare budget estimates, provided each bidder uses the same assumptions. Record whether the alternative changes edge length, seam layout, backsplash height or field labor so the adjustment can be priced separately.'),
      section('Distinguish commercial casework from kitchen equipment',
        'The phrase commercial kitchen cabinets can refer to architectural casework in an employee kitchen or restaurant service area, or to equipment specified for a food-preparation line. Identify the actual use of the room on the drawing and list food-service equipment, exhaust, plumbing and other specialty scopes separately. For a food-preparation area, confirm applicable equipment, material and installation requirements with the project design and food-service teams before asking a cabinet supplier to price it.',
        'The Florida Building Commission publishes resources for the 8th Edition (2023). Ask the design team and permitting authority which edition and supplements govern the project, and record the applicable requirements in the bid documents.',
        source('https://www.floridabuilding.org/fbc/links_to_code_resources.html', 'Florida Building Commission code resources'),
        'For a staff kitchen or breakroom, record the cabinet elevations, sink base, appliance openings, worktop, backsplash and any required support. For a restaurant dining or service area, clarify whether the bid includes built-in banquette bases, point-of-sale counters, display shelving or any movable furniture. Include grain direction, edge treatments and exposed back panels where customers will see them. Assign the party responsible for each connection so the cabinet quote and the equipment quote can be reconciled.',
        'For example, in a hypothetical Florida medical office with eight rooms using the same sink base, assign one standard elevation and mark the two rooms with reversed plumbing as a separate configuration. A reception desk and an employee kitchenette each get their own drawing and surface row. Apply the finish approval to the named rooms only, and use the exception list to identify changes to openings, hardware or counter dimensions. Before release, reconcile quantities by room and ask the designer to sign off on the affected cabinet and surface drawings together.',
        'Price the same receiving point when comparing Florida wholesale cabinets with a local casework proposal. Compare drawings, packing, freight, unloading, field measurement, fabrication and installation as separate responsibilities. Give the bidder each location and its access constraints. An Orlando tenant fit-out might require a reserved loading dock while another site accepts a warehouse drop. The job schedule should state which locations can take full room packages and where the site will need smaller releases.',
        link('/orlando-commercial-project-supply/', 'Plan commercial receiving in Central Florida'),
        link('/restaurant-franchise-furniture-packages/', 'Plan furniture packages for a restaurant rollout')),
      visual(section('Establish a finish and construction approval',
        'Review the front and surface together under the lighting expected in the room. Confirm cabinet finish, edge, hardware, surface reference and transitions before broad release. A sample can answer appearance questions. A mockup can also test drawer clearance, door swing, equipment location, counter height and the exposed joint between surface and cabinet. Decide which questions require a mockup and who signs it off.',
        'Give the approved sample a reference that can be copied into the drawings and production record. Include approved tolerances and what should trigger a new approval. A change to cabinet depth or backsplash material may need a separate surface review even if the color stays the same. Hold the affected item for a decision and keep unrelated lines moving where possible.',
        link('/countertops/', 'Review countertop materials and edge references')),
        'quality-inspection-b23947e.jpg', 'Quality inspection at Asina Global’s manufacturing partner', 'Manufacturing partner quality inspection'),
      section('Write down the handoff from drawings to installation',
        'Name a responsible party for drawing approval, field measurement, substrate and support review, templating, fabrication release, freight, unloading, staging and installation. Identify dates that are estimates and dates backed by a release or booking. Discuss what happens if an opening is incomplete when the measurer arrives or a site cannot receive on the planned date.',
        'On renovation work, ask whether existing conditions can be verified before demolition and which dimensions remain provisional. On new construction, tie final measurement to a practical readiness milestone. If the installer requires supports or substrates before templating, show that in the schedule. Coordinate protection of finished surfaces and the order in which trades return to complete punch work.'),
      section('Set a receiving plan that matches the room schedule',
        'Use the same run or room identifiers on cartons, jobsite documents and the exceptions log. Identify who can sign for a shipment and who will check counts. Ask whether cabinets land at a warehouse or the jobsite and whether surface deliveries are separate. Confirm size restrictions, unloading equipment and where each package can be staged without obstructing other trades.',
        'Assign a photo record and an exception contact. A receiver should be able to note the label, room and condition of an item while retaining the reference needed to identify a replacement. Keep driver delivery records and internal inspections distinct, and agree during review which documentation the responsible parties need for shortages or damage.'),
      section('Questions before requesting Florida commercial pricing',
        'Can one request include both scopes? Yes. Use the same room schedule for cabinet and surface needs and ask how each scope is priced, approved and handed off. Describe commercial kitchens, vanities, reception rooms or amenity spaces by their location and intended use, with repeat sites listed separately.',
        'What should I send first? Share the Florida destination, approximate room and site counts, project categories, quote target and planned receiving window. Mark pending selections and anything that changes the type or quantity of materials. If the project fits, the team can follow up privately for drawings and specifications. Bring a clear question to the review, such as whether a particular phase can be scoped without waiting for all rooms to be measured.',
        link('/rfq-procurement-resources/', 'Prepare the coordinated cabinet and countertop RFQ'))
    ]
  },
  'orlando-commercial-project-supply': {
    lead: 'For commercial cabinetry, countertop or furniture supply around Orlando, start with the jobsite address, room count and receiving constraints. Asina Global coordinates review from Longwood in Seminole County. For projects in Orange or Seminole County, give the delivery and trade teams the exact jurisdiction, access rules, staging location and target handoff date.',
    related: ['commercial-cabinet-countertop-supply-florida', 'multifamily-cabinet-countertop-supply-florida', 'quartz-countertops-wholesale-florida', 'restaurant-franchise-furniture-packages', 'rfq-procurement-resources'],
    sections: [
      section('Build your Central Florida site list',
        'Longwood sits north of Orlando in Seminole County. Use the actual delivery address for each site, even when the entire bid is described as Greater Orlando. A project may have one address for procurement, another for a staging warehouse and a separate receiving contact at each site. Put all three on the schedule, with the installation parcel or building clearly identified.',
        'For planning, distinguish a Longwood, Lake Mary or Altamonte Springs site from a site in the City of Orlando or elsewhere in Orange County. Ask the general contractor or property manager to verify which jurisdiction and property rules apply at that address. City and county development offices are starting points for the responsible project team when checking permitting or access requirements.',
        'For City of Orlando building work with a direct contract over $5,000, check the Notice of Commencement requirement with the permitting office before work starts. The city directs applicants to record and submit the notice before scheduling an inspection. Ask the contractor to confirm any exceptions and keep the permit schedule separate from the delivery plan.',
        source('https://www.longwoodfl.org/292/Why-Longwood', 'City of Longwood location overview'),
        source('https://www.seminolecountyfl.gov/departments-services/development-services/', 'Seminole County Development Services'),
        source('https://www.orlando.gov/Building-Development/Permits-Inspections/File-a-Recorded-Notice-of-Commencement', 'City of Orlando Notice of Commencement instructions'),
        source('https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0713/Sections/0713.135.html', 'Florida Statutes section 713.135')),
      section('Confirm access before trucks are assigned',
        'A downtown tenant build-out, a shopping-center restaurant and several floors of vanities can each have a different receiving path. Ask for the loading entrance, vehicle limitations, elevator dimensions or service-corridor route, delivery window, advance appointment requirements and unloading equipment. Confirm whether goods can be held onsite and who has access after the delivery crew leaves.',
        'Enter those constraints per address. If the plaza requires a delivery before opening or the building reserves its loading dock in advance, put the restriction in the project packet. When a floor or elevator booking changes, send the revision to purchasing and receiving together. A quote can then identify the required delivery service, whether it can be confirmed now and what depends on later site information.'),
      visual(section('Decide what to review together at each site',
        'Send a single packet for the rooms where cabinetry, countertops and custom furniture affect each other. Include fixed furniture or equipment beside cabinet elevation drawings so openings and clearances can be checked. List movable furniture by item and site, with dimensions and finish references, and record any pieces that need to fit through a restricted loading route.',
        'A reception desk may need cabinet construction, countertop edge and furniture placement confirmed at the same time. Separate approval owners when different parties sign each item. If a cabinet finish sample or surface reference is still open, show when the decision must be made and which areas can proceed independently.',
        link('/commercial-cabinet-countertop-supply-florida/', 'Coordinate the cabinet and countertop package')),
        'quality-inspection-b23947e.jpg', 'Quality inspection at the manufacturing partner facility', 'Asina Global manufacturing partner, photographed during quality inspection'),
      section('Scope commercial countertops for Orlando sites',
        'Identify the surface and intended use at each address, such as quartz worktops in a staff kitchen, vanities in a common area or an exposed reception counter. Provide the approximate dimensions, material reference, edge, backsplash, cutouts and arrangements for handling long or heavy pieces. Confirm whether the fabricator or installer will take final site measurements, check cabinet supports and approve seams before fabrication.',
        'If templating and delivery happen on different dates, name the person who confirms access for each visit. Count the installed tops by room and keep separate records for a finish change or an incomplete base cabinet. A receiving plan for an Orlando tower may need a service-elevator booking, while a nearby retail suite may have its own delivery entrance. Record the restriction for the actual property.',
        link('/quartz-countertops-wholesale-florida/', 'Build a Florida wholesale quartz schedule')),
      section('Tie the load to the fit-out sequence',
        'Working backward from opening or turnover puts receiving in the correct place on a fit-out schedule. Start with the latest date each scope can be installed and list the milestones that make it possible. For instance, cabinet placement may depend on walls and floor readiness, while final surface measurements can depend on cabinet locations, appliances and other field conditions.',
        'Tell the supply team how the site divides the work by building, floor, tenant or room. Discuss which cartons should arrive together and which can stay at staging until the next phase. List who checks labels and quantity, who records visible damage, and who approves the revised sequence when site conditions change. Give each phase its own delivery contact and backup.',
        link('/restaurant-franchise-furniture-packages/', 'Plan furniture receiving across franchise locations')),
      section('Confirm Longwood contact details before a visit',
        'The Asina Global office is in Longwood. Arrange an appointment before visiting. For a project that uses an offsite warehouse or multiple Orlando-area locations, keep the office address separate from freight instructions and specify the receiving contact on the purchase documents. If the job needs both a warehouse drop and delivery to the property, ask each party when custody changes and how the records are shared.',
        source('https://maps.app.goo.gl/WsPbwyXMaGTXLbdt5', 'Asina Global’s Longwood listing and map directions'),
        source('https://pcn.us01.procore.com/p/asina-global-llc-longwood', 'Asina Global’s Procore supplier listing')),
      section('Questions from Orlando-area project teams',
        'Where do reviews start? Begin online with the destination, planned categories, approximate quantities and target dates. Add an operations contact if a different person will coordinate access or review staged delivery. If there are several delivery locations, summarize the full scope and identify which site needs attention first.',
        'Which local projects can use the review? Commercial interiors, repeat restaurant sites, multifamily units and other planned packages can submit the project basics. Include the approximate count even if a contractor is still reconciling drawings. For replacement stock or a single urgent purchase, identify the exact item and required date early so the team can determine whether the project supply path fits.',
        'How do I prepare for a quote? Mark which finishes, edges, furniture items and dimensions are approved and which remain provisional. Flag any jobsite limitation that might change freight, packing or staging. Keep the latest plans available for follow-up if the project fits. The Florida-wide guide covers common bid responsibilities and the multifamily guide gives a schedule format for repeat unit types.',
        link('/project-review/#contact-details', 'Find Longwood contact and map details'),
        link('/multifamily-cabinet-countertop-supply-florida/', 'Plan Florida multifamily unit packages'))
    ]
  },
  'multifamily-cabinet-countertop-supply-florida': {
    lead: 'Start a Florida multifamily cabinet and countertop package with a count by unit type and one representative layout per type. Separate handed layouts, accessible units, finish alternates and amenity rooms. Match cabinet and surface approvals to building releases and decide who measures, approves, receives and installs each phase.',
    related: ['commercial-cabinet-countertop-supply-florida', 'orlando-commercial-project-supply', 'quartz-countertops-wholesale-florida', 'rfq-procurement-resources', 'cabinet-lead-times-builders-import-stock'],
    sections: [
      section('Count kitchens and vanities by drawing revision',
        'The room schedule is the link between construction drawings and a purchasing release. For every unit type, list how many kitchens, vanities and other cabinet runs use the expected detail. Include each location, handed variation, finish package, drawing number and revision. Keep amenity and leasing rooms separate from resident units so the approval record and quantities remain clear.',
        'A worked example can expose counting mistakes before quoting. Suppose a hypothetical building has 24 apartments, with 16 standard kitchens, six mirrored kitchens and two units with separate accessibility requirements. The order still totals 24 rooms, but each configuration keeps its own item list and countertop cutouts. Compare that list with each floor plan and verify that vanities and shared areas have their own counts.',
        'Ask the design team to identify which accessibility rules apply before assigning a unit type. For example, ADA section 804.2.1 sets a 40-inch minimum clearance for a covered pass-through kitchen. The project’s design team should confirm which rules and dimensions need to appear on the cabinet and countertop drawings.',
        source('https://www.access-board.gov/guidelines-and-standards/buildings-and-sites/about-the-ada-standards/ada-standards/', 'U.S. Access Board ADA Standards, section 804')),
      visual(section('Approve one representative unit for each repeat condition',
        'Use a drawing, sample or mockup to agree on the level of approval needed for each repeated layout. A cabinet sample can settle finish and edge questions. A representative room can expose conflicts between door swings, adjacent walls, appliance clearances, sink placement and countertop edges. Record the approvals that carry into later phases and the conditions that need to be checked again.',
        'Keep references alongside the approved schedule. If a model unit used a finish unavailable for the next building, identify alternatives and request a new approval before releasing an affected package. Log the accepted color and construction, the person who signed off and the drawings it applies to. The receiver should be able to match an exception to a clearly labeled area.',
        link('/process/', 'See the design and production review process')),
        'quality-inspection-b23947e.jpg', 'Quality check at the cabinet manufacturing partner', 'Quality inspection at Asina Global’s manufacturing partner'),
      section('Compare assembled and ready-to-assemble schedules',
        'Ask bidders for an equivalent specification and the same receiving point before comparing assembly methods. Compare packed dimensions, carton count, handling crew and storage footprint. An assembled package can move some labor offsite and arrive with larger handling dimensions. Ready-to-assemble cabinetry shifts labor, tools and inspection to the responsible assembly crew.',
        'List the expected site sequence for each option. Confirm where boxes can be opened, when cabinets will be built, how packages remain identified between assembly and installation, and what happens if hardware or a part is missing. Ask whether the delivery schedule and access route fit the largest package in the bid. Keep labor and protection costs within the comparison.',
        link('/import-vs-domestic-cabinets-cost/', 'Compare cabinet quotes at the same handoff'),
        link('/wholesale-cabinet-supply-for-dealers/', 'Review ordering and replacement terms for cabinet dealers')),
      section('Use the model unit to test the installation sequence',
        'Run the model unit using the process planned for production. Record where installers open cartons, which walls are ready to receive cabinets, whether filler or trim changes occur in the field, and when the countertop team can measure. Check plumbing clearance, appliance openings, door or drawer travel and support locations using the active drawings. Have the designated approval owner record the changes and communicate them before the production team locks the repeated package.',
        'For the hypothetical 24-unit schedule, imagine that the first floor release contains six standard kitchens, two mirrored layouts and one unit with separate accessibility requirements. The team can mark those nine kitchens as one cabinet shipment, then decide whether countertop fabrication should use one or several measurement appointments. If the accessible unit needs a revised detail, put that unit on hold and check that the unapproved change is isolated before releasing the rest. A phase log should connect each unit, revision, measured condition and appointment to the correct quote and purchase order.',
        'Protect the quantities when a detail changes after the model unit. If four vanities move from one finish package to another, reduce the first quantity by four and increase the second by four. Identify whether released units are affected. Ask the supplier which packages can be revised and whether the revised finish requires another sample or approval. Update carton labels and the site receiving schedule from the same change record.',
        'In a phased Florida delivery with limited storage, have the jobsite team confirm the number of complete unit packages it can receive and protect. Keep the delivery date separate from the installation and turnover dates, and include the expected lead time to resolve a damaged or missing piece. Assign one person to confirm each building is ready before the next shipment leaves staging. Avoid using open or partially unpacked cartons as replacement stock without identifying where the parts belong.',
        link('/cabinet-lead-times-builders-import-stock/', 'Build an approval, delivery and installation schedule')),
      section('Coordinate countertop approvals with building releases',
        'Track material, edge, backsplash and cutout details by unit type. Identify which dimensions may be used for pricing and which will be verified before fabrication. Document every finish exception, including a vanity surface that uses a different material or edge from the kitchen. Match the surface schedule to cabinet drawings and appliance information so each fabricator sees the active revision.',
        'Release phases based on actual building readiness and receiving capacity. A building can be ready for cabinet staging before countertops can be templated. List each release trigger and the party responsible for confirming it. Work backward from turnover, reserving time for approvals, production, inspection, packing, transport, site check-in, installation and a correction window.',
        link('/quartz-countertops-wholesale-florida/', 'Prepare the quartz countertop bid schedule')),
      section('Prepare receiving and replacements by phase',
        'Mark cartons by building, floor, unit and component so the receiver can reconcile the shipment with a packing list. Decide who checks quantities and condition, what photos document an exception and where a short or damaged item is recorded. Agree who can receive on behalf of the site if the primary contact is unavailable.',
        'On phased projects, avoid borrowing parts from future deliveries without an inventory record. A missing hinge or drawer front can create a second shortage when the next unit starts. Keep the affected unit, part identifier, finish reference, approximate need date and replacement responsibility in a shared log. Review spare material and replacement needs by phase before the release closes.'),
      section('Questions before a multifamily bid',
        'What should the buyer send first? Share the Florida location, total unit count broken out by type, room categories, current drawing stage and planned release dates. Identify approved materials, open selections and any date that depends on approval. A complete set of drawings can follow privately if the project fits.',
        'Can each phase have a different finish? Yes, if the quote and schedule distinctly identify the variants. Mark differences by building or unit type, and reconcile the count before each release. Give the approval owner a clear view of which finish package was priced, which one is approved and where each is used.',
        link('/rfq-procurement-resources/', 'Use the project bid checklist for a multifamily request'))
    ]
  },
  'restaurant-franchise-furniture-packages': {
    lead: 'Build a restaurant franchise furniture rollout around one approved store package and a separate exceptions list for every location. Confirm drawings, samples, release dates and receiving before repeating the order. Give each site a furniture count, target opening date and owner for checking deliveries, so changes can be priced and traced.',
    related: ['orlando-commercial-project-supply', 'commercial-cabinet-countertop-supply-florida', 'rfq-procurement-resources', 'manufacturing-quality', 'cabinet-lead-times-builders-import-stock'],
    sections: [
      section('Create a representative restaurant furniture packet',
        'Start with a current floor plan and an item schedule for the first location. Give every table, chair, stool, bench, booth, base and outdoor piece an identifier. For each line, note intended use, dimensions, material, finish, quantity and whether the design is standard or still open. Include the brand’s drawings or other reference and list the person who decides whether an alternate meets the brief.',
        'Record fixed and movable items separately. A booth or banquette may depend on field dimensions and the trade coordinating anchors, power, or adjacent finishes. Movable items need their own care, handling and storage plan. A worksheet with room or zone identifiers helps the team compare the count to the seating layout and find errors before the purchase is released.'),
      visual(section('Approve the first store before repeating its specification',
        'Ask the brand, design and procurement teams which decisions require samples or a mockup. An upholstery swatch, a finish panel and a complete chair answer different questions. Define what the team will check for each review, including look and feel, material consistency, dimensions, fit with adjacent pieces and any project-specific performance documentation.',
        'Keep the approved sample and drawing revision tied to the purchase specification. Photograph the reviewed item if helpful and record whether a change can be approved by a local operator or needs brand sign-off. A small revision to upholstery or table height should be traceable to the affected item and phase. Ask how a reviewed change makes its way into production records, pack lists and replacements.'),
        'seo-pages/restaurant-furniture-detail-2.webp', 'Dining table and chairs arranged at an outdoor waterfront location', 'Outdoor dining furniture reference'),
      section('Put every local exception in the franchise repeat kit',
        'Each location needs an order count and an exceptions list. A remodel may reuse some furniture, a narrow storefront may change booth dimensions and a patio may need a different finish or material. Track these changes by store and item, with the pricing status and approver. Keep the unchanged items tied to the first approved package.',
        'For example, a hypothetical three-location rollout may use one chair specification at all sites and a separate outdoor group at one. Put the outdoor pieces on a separate schedule line with the required location, use conditions, finish and quantity. This keeps one special order from being rolled into every subsequent release and gives the receiving team the right count for that store.',
        'Use the site’s approved dining layout to specify accessible tables and bases. Where ADA sections 226 and 902 apply, accessible dining top heights span 28 to 34 inches above the finished floor. Check the spaces under and around each table against the project drawings before approving substitutions.',
        diningStandard),
      section('Work backward from each receiving window',
        'A store opening date leaves work after receiving. Schedule time for unloading, assembly, inspection or installation, cleanup and any replacement before opening. From the receiving date, work backward through dispatch, packing and label review, production, sample acceptance and drawing approval. Give each milestone an owner and record the assumption behind any estimate.',
        'Verify dock or curb access, mall or landlord restrictions, interior handling routes and holding capacity for each site. A location that cannot receive its full package at once may need staged delivery or different labels and packing order. Confirm who handles temporary storage, who can sign for packages and who checks count and condition before the delivery is closed.',
        link('/cabinet-lead-times-builders-import-stock/', 'See how to work backward from a receiving date'),
        link('/orlando-commercial-project-supply/', 'Check delivery access and fit-out requirements for Orlando sites')),
      section('Plan reorders and exceptions before the first dispatch',
        'Ask the supplier to confirm how it will identify a replacement piece after the original order. Keep the item number, material, finish, drawing revision and location in the receiving log. Record a visible discrepancy while the label and packaging can still be matched to the shipment. Ask which photos and delivery documents are expected, and who compares them with the shop and packing records.',
        'For future stores, confirm availability and any changes each time the schedule is released. Evaluate the floor plan and counts afresh even when the branded specification repeats. If procurement needs extra pieces for later repairs, ask how they will be packed, identified and stored, and whether the quantity should be included with the site order or the rollout reserve.'),
      section('Questions before requesting a rollout quote',
        'Which items can a package cover? Bring the full furniture list, with items such as dining chairs, tables, stools, booths and outdoor pieces separated. Each project review evaluates which categories and specifications fit. Include fixed construction or equipment only where it clarifies the dimensions and responsibilities of the furniture package.',
        'When can timing and minimums be confirmed? Share the material direction, approximate quantities by site and phase, delivery destinations, brand requirements and date targets. Ask which quote inputs remain open and which approval starts production planning. If the initial scope fits, the drawings and specifications can follow privately. Confirm minimums, pricing and release timing against the approved package.',
        link('/custom-furniture-packages/', 'Review restaurant and commercial furniture supply'))
    ]
  },
  'wholesale-cabinet-supply-for-dealers': {
    lead: 'For Florida dealer cabinet supply, begin with one representative order and an approval record you can reuse. Ask about minimums, stock versus production, receiving, substitutions and replacements before quoting repeat work. Give future releases their own quantities, delivery point and revision so the supplier can confirm what still applies.',
    related: ['how-to-choose-wholesale-cabinet-supplier', 'rfq-procurement-resources', 'cabinet-lead-times-builders-import-stock', 'import-vs-domestic-cabinets-cost', 'commercial-cabinet-countertop-supply-florida'],
    sections: [
      section('Start with an order that represents the dealer program',
        'Pick a job that shows your expected cabinet mix. Include base, wall and tall units, exposed panels, trim, accessories and hardware where applicable. Give each line an item identifier and a drawing or catalog reference. Separate sizes, handed configurations and nonstandard cabinet details so bidders can see where a repeatable program ends and a project-specific request begins.',
        'Use the destination and receiving method you expect for later work. A bulk delivery to a dealer warehouse is different from a phased delivery to active jobsites. Identify which responsibilities stay with the dealer, the end customer and the supply team. Agree in writing who handles scope changes and end-customer communication before sharing project information.',
        link('/how-many-kitchens-fit-40ft-container/', 'Estimate container fit for a dealer order'),
        link('/import-vs-domestic-cabinets-cost/', 'Compare stock and import quote scopes')),
      visual(section('Make an approved specification easy to reuse',
        'Record the cabinet construction, face profiles, finish references, drawer and hinge requirements and assembly method. Attach the accepted sample or drawing revision to each specification. Give prices and release notes the same version reference so staff can track the difference between an approved order and a later alternate.',
        'Decide what happens when a finish, piece or detail cannot be repeated. A substitution can affect matching fronts, cleaning, fit, availability of spare parts and how the dealer explains the change to a buyer. Ask who approves a substitute and which cases require a fresh sample. Keep the old and new references in the program file to help with repairs and later matching.'),
        'cnc-machine-affa0ed.jpg', 'CNC machining at Asina Global’s cabinet manufacturing partner', 'Cabinet manufacturing partner CNC production'),
      section('Compare stock and production-to-order commitments',
        'Ask for availability by exact item and finish. Confirm the date a stock position was checked, whether units can be reserved, how partial availability affects the quote and what replacement stock can be expected after delivery. For production to order, ask what triggers the schedule and which approvals or quantities must be accepted first.',
        'Verify how minimums apply by item, finish, order or release. Ask how pricing changes if different items are grouped, if a project is split into phases or if one style needs a small replacement run. The first order sets a baseline, but the dealer should review commercial terms and availability on each release. Keep supplier estimates, reservations and approved commitments distinct.',
        'If buying for resale and claiming a Florida sales tax exemption, have your tax team verify the applicable documentation. The Florida Department of Revenue states that its annual resale certificates generally expire on December 31.',
        source('https://floridarevenue.com/taxes/taxesfees/pages/annual_resale_certificate_sut.aspx', 'Florida Department of Revenue annual resale certificate guidance'),
        link('/cabinet-lead-times-builders-import-stock/', 'Compare stock and import cabinet lead times')),
      section('Set up carton labels for your receiving team',
        'Give the supply team a warehouse or site contact and describe how the dealer receives, checks and redistributes packages. Ask for a packing list showing which cartons contain each line item and whether parts are packed across several packages. When shipping multiple jobs together, agree on labels that identify the dealer order, room or job and any fragile or special part.',
        'At receiving, reconcile quantities to the packing list. Record shortages and damage while you can still trace the package label and shipment documents. A shared exception log can show item, finish, count, photo record and the person responsible for response. Define what documentation and timing the shipment parties require before the first order leaves production.'),
      section('Plan repeat orders, replacements and pricing reviews',
        'Before quoting future work, check the current finish and drawing revision, exact quantities, destination and customer need date. Confirm the supply schedule again if a finish, volume or packaging method changed. For phased jobs, state which release needs approval now and what information remains tentative for later releases.',
        'Agree how to identify and price a reorder, how freight applies to a small shipment and whether the original finish can be matched. Ask what spares might benefit the program without tying up inventory unnecessarily. Keep an owner for any unresolved change that affects customer scheduling. Updating the program record after the first delivery makes future bid assumptions easier to verify.',
        'Use the same record when a new salesperson, project manager or warehouse lead takes over. Give that person the current order revision and mark which options may still be quoted. Close the original exception only after the corrected part is identified against the original request and assigned to the right customer or project.',
        link('/how-to-choose-wholesale-cabinet-supplier/', 'Compare wholesale cabinet suppliers on a shared specification')),
      section('Questions before a dealer supply review',
        'Can a dealer mix standard and custom dimensions? List standard lines and exceptions separately. Supply review can then establish which lines are suitable for a repeat specification and which need their own drawing or approval. Mark tentative options and ask how they affect quantities and quote comparison.',
        'What should I send first? Share the Florida delivery location, approximate package size, cabinet type and finish direction, destination and receiving dates. Mention whether the intent is one order, phased project releases or a repeat dealer program. Keep the latest plans and cabinet schedules for private follow-up after the initial fit review.',
        link('/rfq-procurement-resources/', 'Prepare a dealer cabinet quote request'))
    ]
  }
};

export const quartzGuideEntry = {
  slug: 'quartz-countertops-wholesale-florida',
  hub: 'commercial-supply',
  topic: 'quartz-procurement',
  title: 'Wholesale quartz countertops for Florida projects',
  seoTitle: 'Wholesale Quartz Countertops in Florida',
  description: 'Prepare a wholesale quartz bid for a Florida commercial or multifamily project using surface references, quantities, cutouts and fabrication scope.',
  lead: 'Price wholesale quartz countertops for a Florida project against one surface schedule. Include the material reference, approximate square footage, edges, backsplash, cutouts and destination. Separate material supply, fabrication and installation in the quote so procurement can compare the same handoff and identify which dimensions still need field verification.',
  related: ['commercial-cabinet-countertop-supply-florida', 'orlando-commercial-project-supply', 'multifamily-cabinet-countertop-supply-florida', 'rfq-procurement-resources'],
  sections: [
    section('Start with the quartz material and intended use',
      'Choose a reference from the countertop catalog and record the name, code and finish where available. Give the supplier the intended use for each area, such as apartment kitchen, vanity, reception or employee break room. Indicate whether the project needs a uniform visual direction or uses more than one surface option by floor or site. Ask what reference will be used for the approval.',
      'A small sample can narrow the color direction, while the layout of a patterned surface is easier to review with larger references or slab imagery. Keep the intended seam location and pattern direction in the design discussion. Ask which appearance variations are expected and what documentation will be used to approve material before fabrication.',
      link('/countertops/', 'See quartz material references and edge options')),
    section('Create a quantity schedule both trades can use',
      'Use a row per cabinet run or surface piece and add the repeated room count. Separate kitchens, vanities, common rooms and atypical pieces. Capture preliminary length and depth plus backsplash length and height where available. Identify whether the area is by finished surface, by slab, or provisional. Do not assume that a single square-foot figure covers a detailed cutting plan.',
      'For example, 12 hypothetical kitchens at 30 square feet each give a preliminary 360 square feet of finished top area. Mark the number as an estimating input. Layout, seams, slab dimensions, cutout locations, breaks, pattern matching and offcuts determine material requirements after the relevant plans and dimensions are approved. List any backsplash area separately so reviewers know whether it is counted.',
      'Slab dimensions vary by product. Cambria lists approximate dimensions of 122 × 55.5 inches for standard slabs and 132 × 65.5 inches for jumbo slabs. Use these as manufacturer examples and ask your fabricator to confirm the quoted slab dimensions, bundle quantity, price and usable yield.',
      source('https://www.cambriausa.com/content/dam/cusa/sales-marketing-collateral/product-technical-information/product-specification-sheet-english.pdf#page=1', 'Cambria product specification sheet')),
    visual(section('Put the edge, seam and fixture details on the drawings',
      'Give the fabricator the intended edge profile, exposed edges, cutouts, seams and any full-height backsplash conditions. Pair each opening with the appliance or fixture reference and identify who provides the current specification. Note walls, outlets and adjacent existing materials. Confirm which drawings show every surface condition that affects the price and final fit.',
      'Assign the party responsible for measuring, checking supports, templating and approving fabrication. In early pricing, a dimension can be a planning allowance. Before release, the fabricator may need compatible substrates, an accessible site and the installed cabinet layout. Agree which items must be in place before measurement and what changes require a fresh review.'),
      'seo-pages/countertop-quartz-codes-detail-2.webp', 'Quartz surface reference with black veining on a light background', 'Quartz catalog surface reference'),
    section('Compare prices at the same point of responsibility',
      'Ask bidders to say what their scope includes. Line items may include material, fabrication, edging, openings, packing, delivery, unloading and installation, depending on the package. Record the place where the shipment changes hands and which charges could arise from site conditions. Connect any quote allowances back to the surface schedule and the drawings that support them.',
      'For comparisons, use the same material direction, quantity method, finish, edge and handoff. A number for material supply and a number for completed installation include different work. Separate approved selections from alternates and identify who verifies each measured dimension. Ask when estimated quantities or allowances are reconciled and how revisions will be documented.',
      link('/commercial-cabinet-countertop-supply-florida/', 'Coordinate surface and cabinet bid responsibilities'),
        link('/orlando-commercial-project-supply/', 'Plan countertop delivery for an Orlando project')),
    section('Plan release and receiving for repeat locations',
      'Group surfaces by property, building, floor or unit type. Define who can confirm that a phase is ready, where materials can be received and whether they must move through a restricted door, elevator or loading bay. Confirm packing, handling and who checks condition at each handoff. Where a fabricator holds material, put that location and the transfer to site into the plan.',
      'If tops vary by floor plan or finish, track the change on the production and receiving documents. Reconcile identical-looking pieces to room identifiers, and identify any spares or onward shipments. Ask how each party reports shortages and records damage before a package is opened, moved or installed. Make the handling plan available to the construction and purchasing teams.',
      link('/multifamily-cabinet-countertop-supply-florida/', 'Build a phased surface schedule for multifamily units')),
    section('Questions before requesting wholesale quartz pricing',
      'What is the difference between wholesale quartz and a retail countertop replacement? A wholesale project quote starts with the slab reference and quantities across rooms or sites. A retail replacement quote may cover measuring, fabrication and installation for one space. Ask each bidder to list the included work and the party responsible for each handoff.',
      source('https://www.cambriausa.com/quartz-countertops/planning/countertop-replacement', 'Cambria countertop replacement process'),
      'Is wholesale quartz always cheaper, and how many slabs must I buy? Compare quotes at the same handoff on the same material specification. A price per slab may leave fabrication, edge work, cutouts, delivery and installation to other parties. Minimums can vary with the slab reference, supplier and release plan. Ask the quote owner to confirm any minimum or bundle quantity for the selected material, and keep finished square footage separate from the total slab quantity required.',
      'Can one bid cover different rooms or properties? Yes. Keep each room, building or site on a distinct line and make the material and edge references clear. Give each release its own quantity and receiving target. Ask which selections can be reviewed once and which require a separate measurement or approval.',
      'What should I send first? Share your Florida destination, approximate quantities, quartz references or finish direction, the project categories and target schedule. Note fabrication or install responsibilities if already assigned. Mark what still depends on the site or the final cabinet drawings. If the project fits, plans and detailed surface specifications can be shared privately.',
      link('/rfq-procurement-resources/', 'Prepare the countertop RFQ'))
  ]
};

const buyerRoutes = [
  ['commercial-mixed', 'Cabinet and countertop packages for Florida commercial projects', 'Scope cabinet layouts, surface schedules and trade responsibilities on the same bid. The statewide guide covers room counts, approval records, fabrication boundaries and receiving for Florida projects.', '/commercial-cabinet-countertop-supply-florida/', 'Read the Florida commercial cabinet and countertop guide'],
  ['orlando', 'Project supply near Orlando', 'Use the local guide for a project in Seminole or Orange County. It covers site addresses, loading access, delivery windows and the path to project review from Longwood.', '/orlando-commercial-project-supply/', 'Plan an Orlando-area commercial package'],
  ['multifamily-supply', 'Florida multifamily unit packages', 'Start with unit counts, handed layouts and an approval reference for each repeat condition. The Florida multifamily guide puts cabinet and surface schedules together by phase.', '/multifamily-cabinet-countertop-supply-florida/', 'Read the Florida multifamily supply guide'],
  ['dealer-supply', 'Wholesale cabinet buying for dealers', 'Use one representative order to review the proposed program. The dealer guide covers approvals, minimums, stock and production quotes, carton records and reorders.', '/wholesale-cabinet-supply-for-dealers/', 'Review the dealer wholesale cabinet guide'],
  ['supplier-comparison', 'Compare cabinet suppliers for a bid', 'Give each bidder the same scope and compare approvals, quality checks, receiving and replacement responsibilities. Use the checklist when the project team is ready to shortlist suppliers.', '/how-to-choose-wholesale-cabinet-supplier/', 'Read the wholesale supplier selection checklist'],
  ['quartz-procurement', 'Wholesale quartz countertop procurement', 'Use a surface schedule to compare Florida quartz quotes. The guide covers estimating quantities, fabrication and installation scope, and the site information needed for final measurement.', '/quartz-countertops-wholesale-florida/', 'Prepare a Florida wholesale quartz bid']
];

const restaurantRoute = ['restaurant-furniture', 'Furniture packages that repeat across locations', 'Start with an approved furniture packet for one store. The franchise guide shows how to carry that specification into repeat orders, manage site exceptions, and plan receiving and rollout milestones.', '/restaurant-franchise-furniture-packages/', 'Read the restaurant franchise rollout guide'];

const repeatRoutes = [
  ['multifamily-supply', 'Coordinate surfaces across a multifamily release', 'Link cabinet and countertop schedules by unit type, then assign the drawing approvals and receiving dates that govern each building release. Use the Florida guide to prepare the combined bid.', '/multifamily-cabinet-countertop-supply-florida/', 'Read the Florida multifamily supply guide'],
  ['dealer-supply', 'Carry an approved cabinet specification into reorders', 'Decide how the first dealer order will identify stock and custom items, approved finishes, carton labels and future replacements. Keep quote terms and quantities current for each release.', '/wholesale-cabinet-supply-for-dealers/', 'Review Florida dealer cabinet supply']
];

function summaryArticle([id, visibleTitle, summaryText, summaryPath, summaryLinkText]) {
  return {
    id, label: visibleTitle, visibleTitle, description: summaryText,
    summaryOnly: true, summaryText, summaryPath, summaryLinkText, keywords: [], sections: []
  };
}

function overviewArticle(original, visibleTitle, description, sections) {
  return { ...original, visibleTitle, description, sections };
}

export const restaurantFurnitureMetadata = {
  title: 'Restaurant Franchise Furniture Packages | Asina Global',
  description: 'Plan restaurant franchise furniture packages with item schedules, order minimums, lead-time questions and site approvals. Coordinate receiving by location.'
};

export function normalizeMarketHubs(pages) {
  return pages.map(page => {
    if (page.id === 'commercial-supply') {
      const overview = overviewArticle(
        page.articles.find(article => article.id === 'buyer-paths'),
        'Choose a guide by the package you are buying',
        'Find the guide for your location and procurement scope.',
        [section('Find the right path',
          'Use the category that best describes your quote. For mixed work, start with the cabinet and countertop guide and add the local or unit-type guide if it changes receiving, measurements or the schedule.',
          link('/rfq-procurement-resources/', 'Prepare the bid request'),
          link('/restaurant-franchise-furniture-packages/', 'Plan a restaurant franchise furniture package'))]
      );
      return {
        ...page,
        lead: 'Find the guide that fits your Florida project. Start with your location, package type and whether the layout or specification repeats.',
        articles: [overview, ...buyerRoutes.map(summaryArticle)]
      };
    }
    if (page.id === 'multi-unit-supply') {
      const overview = overviewArticle(
        page.articles.find(article => article.id === 'multi-unit'),
        'Set a cabinet specification for repeat orders',
        'Give each repeated cabinet package the same approval reference and record which units differ.',
        [
          section('Use one room reference per repeat layout',
            'Give every repeat layout a drawing revision, room identifier and approval owner. Use those same references to check the cabinet box, front profile, finish and hardware before the order moves into production. Record the approved sample or mockup beside the drawing revision. Make the record available to procurement, the production team and whoever checks the package on arrival.',
            link('/cabinet-specifications/', 'Review cabinet construction and specifications')),
          section('Check packaging against the order',
            'Tell the manufacturing and packing team how the job is divided before they label the cartons. Provide the receiving site, internal room or order identifiers, and which groups should be held for a later release. Verify the count and label references against the approved schedule before each dispatch.',
            link('/process/', 'Review cabinet production and packing checks')),
          section('Cabinet options for apartment and multifamily work',
            'Apartment packages often group base, wall and vanity cabinets by repeat layout. Finish, construction and assembly method depend on the specification, use and receiving plan. Compare assembled and ready-to-assemble packages against the same room requirements and account for site labor, staging, replacement parts and the way each unit is labeled.',
            link('/multifamily-cabinet-countertop-supply-florida/', 'Review the worked Florida multifamily schedule'),
            link('/rfq-procurement-resources/', 'Prepare the multifamily RFQ')),
          section('Choose the right guide for each buying decision',
            'Use the multifamily guide when the key decision is which cabinet and countertop packages repeat across units, and which need their own drawings, field measurements or release dates. Start with the dealer guide when buying cabinet packages for several customer orders and the priority is consistent specifications, clear reordering terms and a receiving process your team can use repeatedly.',
            'Use the RFQ guide when bidders are pricing different versions of the package or the team still needs to assign delivery, installation or replacement responsibilities. Send the same room schedule and receiving assumptions to every bidder. Mark the decisions that are still open so price differences can be traced to scope, materials or timing.',
            'If a release combines several job sites, decide whether a single receiver will sort cartons or each site will receive its own shipment. Put that choice on the bid request so carriers and suppliers price the same service. Compare the storage, transfer and inspection work the buyer would still need to arrange.')
        ]
      );
      return {
        ...page,
        lead: 'Plan a repeatable cabinet package by documenting one approved specification, identifying room or order exceptions and deciding how to receive each release.',
        articles: [overview, ...repeatRoutes.map(summaryArticle)]
      };
    }
    if (page.id === 'furniture-packages') {
      const overview = overviewArticle(
        page.articles.find(article => article.id === 'furniture'),
        'Supply for restaurant and commercial furniture packages',
        'Coordinate tables, seating and other furniture across a planned floor layout.',
        [
          section('Build the commercial furniture package',
            'Submit the approximate item count, intended use, project location, target timing and material direction. A restaurant furniture package can include tables, chairs, stools, booths, benches and outdoor pieces, subject to project fit. Use the floor plan to identify fixed items, movable items and conditions that affect installation or delivery.',
            'Keep specification, finish and dimensions together on the furniture schedule. Confirm who approves furniture drawings and samples, which tasks the site team handles and what information is needed for the quote. If the initial inquiry fits, furniture drawings and related plans can be shared privately during follow-up.',
            link('/rfq-procurement-resources/', 'Prepare the furniture package RFQ')),
          section('Compare a single restaurant order with a chain rollout',
            'For one restaurant, request a package against its floor plan and opening date. For a chain buying in bulk, request a repeatable schedule with each location, item quantity, finish and release window. Approve a representative seating and table package first, then list what can repeat and which locations need an exception. Establish a common revision and ask how substitutions, replacement parts and site delivery will be handled.',
            'Ask the supplier to confirm minimum quantities and lead times for the selected materials, product mix, approval path and receiving locations. For example, if four hypothetical locations each need 18 chairs and six tables, ask for pricing on the combined 72 chairs and 24 tables and separate the site allocations. Keep the opening schedule with the order rather than assuming all four sites can receive on one day.',
            link('/restaurant-franchise-furniture-packages/', 'Plan wholesale furniture for multiple restaurant sites')),
          section('Review finishes and use conditions',
            'Identify high-use areas, outdoor exposure and brand finish requirements where they affect design and materials. Provide dimensions or allowances for aisleways, doors and nearby fixed pieces. Confirm each item and its installation needs against the final layout before ordering.',
            link('/commercial-cabinet-countertop-supply-florida/', 'Coordinate furniture with related commercial cabinet and countertop work')),
          section('What a restaurant furniture supplier should include',
            'Start with a furniture schedule organized by zone, such as dining room, bar, patio and waiting area. Put the product dimensions, seat or top height, upholstery, substrate, finish, quantity, and drawing or sample reference on each line. For barstools, verify the actual bar height and any apron or support below the top before approving seat height. Leave enough detail for someone receiving a carton to know where the item belongs.',
            'Ask bidders to state which parts of the finished package they provide. A table quote might cover the top and base but leave assembly, floor anchoring and protection after installation to other parties. For booths or banquettes, identify who measures the finished walls and who coordinates electrical outlets, floor fixing and access clearances. If the drawing needs a dimension the site has not confirmed, give that decision an owner and a due date.',
            'Separate one-site choices from the standard for future locations. A prototype may satisfy the brand’s appearance review, while a finish chip establishes color or a revised shop drawing captures a dimension. Document the purpose of each approval and keep the accepted version beside its item identifier. Request a new approval whenever an alternate changes the feature the first sample was meant to verify.'),
          section('Minimum order and lead-time questions to put in writing',
            'Ask for minimum order requirements and timing on the supplier’s itemized quote. A supplier may price a group of tables and chairs together while checking minimums separately for upholstery, a finish or an item. When procurement compares an opening order and a later replacement order, request the applicable minimum and lead time for each. The quote should identify what event starts each stage of the schedule.',
            specificationTable(['Quote item', 'What to ask the supplier to confirm'], [
              ['Order minimum', 'Ask whether the minimum applies by item, material, finish, shipment or complete package. List any one-time sample separately.'],
              ['Sample or mockup', 'Ask when the sample can be reviewed and what happens to timing if the team requests a change.'],
              ['Production window', 'Record whether the estimate starts at final drawings, material approval, order release or another event.'],
              ['Freight and receiving', 'Request dispatch and receiving dates separately. Show which party books the carrier and confirms the site appointment.'],
              ['Later reorders', 'Ask for replacement terms, finish availability, order minimums and the date by which a reorder must be placed.']
            ]),
            'Keep the table with the selected bid and carry the answers into the purchase order. Ask the supplier to identify which dates depend on a purchaser decision and which depend on availability after release. If the restaurant opening date moves, recheck storage, delivery appointments and any charges for rescheduling before assuming prices or dates still apply.'),
          section('Plan receiving around the restaurant opening',
            'Use the opening calendar to check when the space can receive its furniture. Confirm elevator access, turning room at doors, loading restrictions and whether the floors and walls can be protected. If the project has a temporary receiving address, identify who checks counts and condition there and who arranges the final move. Give the receiver a packing list with location codes so a missing carton can be traced to the correct room.',
            'List any tasks that must happen before the site takes delivery. Fixed seating may require the installer to check anchorage and the site to confirm finished surfaces. Outdoor tables may require an approved location or a different base. Put delivery, unpacking, assembly, attachment and removal of packaging under a named party so the installer can schedule labor against the scope that will actually arrive.'),
          section('Restaurant furniture buying FAQ',
            { type: 'heading', text: 'Can a buyer mix different furniture types in one request?' },
            'Yes. Use the same room plan for tables, chairs, benches and related items, and list the quantity and approval status of each item separately. Group shared finishes for review and flag any outdoor or fixed furniture that needs a separate specification. Ask which lines can be combined commercially and which have their own supplier conditions.',
            { type: 'heading', text: 'How should buyers handle accessible dining locations?' },
            'Give the furniture supplier the approved accessibility layout, including the marked dining locations and the required clearances at table bases. Where ADA sections 226 and 902 apply, at least 5% of dining seating and standing spaces must meet the accessible dining requirements. Ask the project design team to confirm the applicable scope and dispersion before the package is priced.',
            diningStandard,
            { type: 'heading', text: 'What should buyers send for a first review?' },
            'Send the floor plan, item counts, intended materials, the delivery city and the target receiving date. Mark selections that are still under review and include the person who can approve drawings or samples. If the first order will establish a standard for several locations, explain which specifications can repeat and which sites need a separate review.')
        ]
      );
      return {
        ...page, ...restaurantFurnitureMetadata,
        visibleTitle: 'Restaurant franchise furniture packages',
        lead: 'Coordinate seating, tables and other furniture across franchise locations. Set a reusable specification, then plan approvals, order quantities and receiving by site.',
        articles: [
          overview,
          summaryArticle(restaurantRoute),
          overviewArticle(
            page.articles.find(article => article.id === 'hospitality-ffe'),
            'Hospitality furniture and FF&E procurement',
            'Build the furniture scope around the property’s room schedule and brand standards.',
            [section('Define the room sets and ownership',
              'For a hospitality buyer, list the furniture in each guest-room and public-area package and separate furniture from equipment or fixtures carried elsewhere. Indicate who approves the brand standard, who coordinates built-in and freestanding furniture, and who confirms dimensions at the property. If an owner’s representative or purchasing agent is involved, include that contact in the review so approvals can be tracked against the right room set.',
              'For a renovation, identify items to retain and the rooms that can be released together. A sample room can expose clearance or handoff issues before finishes and quantities are repeated. Use the approved room and furniture schedule to confirm delivery, storage and placement by floor or phase. Flag items with project-specific testing or documentation needs before the supplier quotes.',
              link('/rfq-procurement-resources/', 'Prepare the hospitality furniture RFQ'))]
          )
        ]
      };
    }
    return page;
  });
}
