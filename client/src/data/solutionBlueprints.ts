// "How it works" content for each solution page, rendered by components/SolutionBlueprint.tsx:
// a step-by-step workflow (who does what, what the system does, what is automated, the result) and
// what each of the five service categories contributes to the solution. Describes how the solution
// works; no invented clients, metrics or results.

import type { CategoryCode } from './industryServices'

export type BlueprintStep = { title: string; actor: string; system: string; auto: string; output: string }
export type SolutionBlueprintData = {
  /** Short solution name used in headings. */
  name: string
  steps: BlueprintStep[]
  stack: Record<CategoryCode, string>
}

export type SolutionKey = 'fieldService' | 'maintenance' | 'predictive' | 'mom' | 'warehouse' | 'travel'

export const SOLUTION_BLUEPRINTS: Record<SolutionKey, SolutionBlueprintData> = {
  fieldService: {
    name: 'HVAC / MEP field service management',
    steps: [
      { title: 'Request', actor: 'Customer', system: 'A call, web form or chat becomes a job, linked to the customer and their equipment history.', auto: 'An AI agent answers after hours, checks urgency and offers a slot.', output: 'Job created with the right priority' },
      { title: 'Dispatch', actor: 'Dispatcher', system: 'The dispatch board suggests the best technician by skills, location and van stock.', auto: 'Routes and drive times are optimised; the customer gets an "on my way" message.', output: 'Technician assigned' },
      { title: 'On site', actor: 'Technician', system: 'The mobile app shows job details, equipment history and the checklist.', auto: 'Photos, readings and notes are captured, offline if there is no signal.', output: 'Work recorded with evidence' },
      { title: 'Quote', actor: 'Technician', system: 'Good-better-best options are built on site from the price book.', auto: 'Agreement discounts and recommended upgrades are applied automatically.', output: 'Quote approved and signed' },
      { title: 'Invoice', actor: 'Office', system: 'The invoice is generated from labour and parts on the job.', auto: 'Card payment is taken and the invoice syncs to accounting.', output: 'Job paid the same day' },
      { title: 'Follow-up', actor: 'System', system: 'A review request and the next maintenance visit are scheduled.', auto: 'Agreement renewals and reminders go out on time.', output: 'Repeat business' },
    ],
    stack: {
      SW: 'Dispatch board, technician app, customer portal, quotes and invoicing',
      AI: 'AI call answering, dispatch suggestions and seasonal demand forecasts',
      DT: 'Photo-based nameplate reading and voice notes that become job reports',
      HW: 'Sensors on customer equipment that raise alerts before a breakdown',
      RD: 'Pilots of new technician tools with one crew before full rollout',
    },
  },
  maintenance: {
    name: 'HVAC / MEP maintenance management',
    steps: [
      { title: 'Assets', actor: 'Engineer', system: 'The asset register is built from handover data or a site survey.', auto: 'QR tags link each asset to its location, documents and history; criticality is ranked.', output: 'Every asset on record' },
      { title: 'Plan PPM', actor: 'Planner', system: 'PPM calendars are generated from the contract and each asset class.', auto: 'Visits are spread across technicians, sites and weeks.', output: 'The year’s PPM plan' },
      { title: 'Fault', actor: 'Tenant or BMS', system: 'A request from the portal, email or a BMS alarm becomes a ticket.', auto: 'Priority is set and the SLA timer starts immediately.', output: 'Reactive ticket under SLA' },
      { title: 'Execute', actor: 'Technician', system: 'Mobile job cards with checklists, readings, photos and sign-off.', auto: 'Spare parts are reserved and stock is updated.', output: 'Audit-ready evidence' },
      { title: 'Condition', actor: 'Engineer', system: 'Readings and runtime trends are compared with limits.', auto: 'Condition-based work orders are raised before failure.', output: 'Problems fixed early' },
      { title: 'Report', actor: 'Client', system: 'PPM completion, SLA performance and asset condition per site.', auto: 'Monthly reports are generated and sent automatically.', output: 'Performance the client can see' },
    ],
    stack: {
      SW: 'Asset register, PPM, tickets, mobile job cards and client portal',
      AI: 'PPM optimisation, fault prediction and automatic work orders',
      DT: 'Building digital twins linking assets, BMS data and maintenance history',
      HW: 'Sensors and BMS gateways that bring live plant data online',
      RD: 'Fault-detection proof of concept on one building first',
    },
  },
  predictive: {
    name: 'predictive maintenance',
    steps: [
      { title: 'Connect', actor: 'Engineer', system: 'Sensors and control-system data are connected for critical assets.', auto: 'Edge gateways buffer and pre-process data next to the machine.', output: 'Live condition data' },
      { title: 'Baseline', actor: 'System', system: 'Normal behaviour is learned for each asset and operating mode.', auto: 'Models are trained on history and live data.', output: 'A health baseline per asset' },
      { title: 'Detect', actor: 'System', system: 'Deviations from the baseline are flagged as they develop.', auto: 'An anomaly score and the likely failure mode are attached.', output: 'Early warning' },
      { title: 'Predict', actor: 'Reliability engineer', system: 'Remaining useful life and risk are estimated.', auto: 'Warnings are ranked by criticality and production impact.', output: 'A prioritised action list' },
      { title: 'Act', actor: 'Planner', system: 'A work order is created in your maintenance system with the evidence.', auto: 'Spare parts and a maintenance window are suggested.', output: 'Planned repair, no surprise stop' },
      { title: 'Learn', actor: 'System', system: 'Repair findings are recorded against the warning.', auto: 'Models are retrained with the outcome.', output: 'Better predictions over time' },
    ],
    stack: {
      SW: 'Asset health dashboards, alerts and maintenance-system integration',
      AI: 'Anomaly detection, failure prediction and remaining useful life',
      DT: 'Edge AI models and asset digital twins',
      HW: 'Vibration, temperature and current sensors with edge gateways',
      RD: 'Feasibility on your failure history before rollout',
    },
  },
  mom: {
    name: 'manufacturing operations management',
    steps: [
      { title: 'Plan', actor: 'Planner', system: 'Orders from the ERP are scheduled across machines, shifts and changeovers.', auto: 'The schedule is optimised against capacity, materials and due dates.', output: 'A feasible production plan' },
      { title: 'Release', actor: 'Supervisor', system: 'Work orders go to the line with instructions, materials and targets.', auto: 'Material availability is checked before release.', output: 'Line ready to start' },
      { title: 'Execute', actor: 'Operator', system: 'Shop-floor screens show the job, targets and in-process checks.', auto: 'Counts and machine states are captured directly from machines.', output: 'Live output against plan' },
      { title: 'Measure', actor: 'System', system: 'OEE, downtime and scrap are calculated as production runs.', auto: 'Stops are classified and operators are prompted for reasons.', output: 'Losses visible as they happen' },
      { title: 'Quality', actor: 'Quality team', system: 'Inspections, SPC and genealogy are recorded per batch or serial.', auto: 'Out-of-limit results put product on hold automatically.', output: 'Traceable product' },
      { title: 'Close', actor: 'Manager', system: 'Completions and consumption are posted to the ERP; the shift report is sent.', auto: 'Recurring losses are ranked with likely causes.', output: 'Clear improvement actions' },
    ],
    stack: {
      SW: 'Scheduling, work orders, shop-floor screens, OEE, quality and traceability',
      AI: 'Schedule optimisation, loss analysis and decision rules',
      DT: 'Line digital twins and camera-based quality inspection',
      HW: 'Machine connectivity and retrofit sensors for older equipment',
      RD: 'A pilot on one line before plant-wide rollout',
    },
  },
  warehouse: {
    name: 'warehouse management',
    steps: [
      { title: 'Receive', actor: 'Receiver', system: 'Inbound goods are scanned against the expected delivery.', auto: 'Shortages, overs and damage are flagged at the dock.', output: 'Stock on the system' },
      { title: 'Put away', actor: 'Operator', system: 'The scanner directs each pallet or item to a location.', auto: 'Slotting rules pick the best location by size and demand.', output: 'Every item located' },
      { title: 'Allocate', actor: 'System', system: 'Orders arrive from the ERP or online store.', auto: 'Stock is allocated and orders are grouped into waves.', output: 'Pick lists ready' },
      { title: 'Pick & pack', actor: 'Picker', system: 'Scanner-guided picking with item and quantity checks.', auto: 'Pick paths are optimised; packing is verified by scan.', output: 'Accurate shipments' },
      { title: 'Ship', actor: 'Dispatcher', system: 'Labels, documents and carrier bookings are produced.', auto: 'The carrier is chosen by service and cost.', output: 'Tracked shipment' },
      { title: 'Count', actor: 'System', system: 'Cycle counts and replenishment run continuously.', auto: 'Replenishment is triggered by demand, not by guesswork.', output: 'Stock you can trust' },
    ],
    stack: {
      SW: 'WMS, scanner apps, dashboards and ERP or store integrations',
      AI: 'Demand forecasting, slotting and labour planning',
      DT: 'Warehouse digital twins and camera-based dimensioning and damage checks',
      HW: 'Barcode and RFID, BLE gateways and condition sensors',
      RD: 'Automation pilots, such as robots or vision, in one zone first',
    },
  },
  travel: {
    name: 'travel agency operations management',
    steps: [
      { title: 'Enquiry', actor: 'Traveller or agent', system: 'Enquiries from web, email and messaging are captured in one place.', auto: 'An AI agent asks the right questions and qualifies the trip.', output: 'A lead with clear requirements' },
      { title: 'Quote', actor: 'Consultant', system: 'The itinerary is built from contracted rates and supplier availability.', auto: 'Prices, markups, taxes and options are calculated automatically.', output: 'A branded quote in minutes' },
      { title: 'Book', actor: 'Consultant', system: 'Confirmation creates bookings for stays, transfers and activities.', auto: 'Supplier requests and vouchers are sent automatically.', output: 'A confirmed trip' },
      { title: 'Payments', actor: 'Finance', system: 'Invoices, deposits and supplier payments are tracked per trip.', auto: 'Payment links and reminders go out on schedule.', output: 'Cash tracked per booking' },
      { title: 'Operate', actor: 'Operations', system: 'Rooming lists, transfers and guides are scheduled.', auto: 'Changes are pushed to suppliers and travellers.', output: 'A trip that runs smoothly' },
      { title: 'After the trip', actor: 'CRM', system: 'Feedback, reviews and repeat offers are managed.', auto: 'Follow-ups are automated for each traveller.', output: 'Repeat bookings' },
    ],
    stack: {
      SW: 'Quotes, bookings, suppliers, B2B agent portal and finance',
      AI: 'AI agents, pricing recommendations and CRM automation',
      DT: 'A multilingual assistant that understands text, voice and images',
      HW: 'GPS trackers for transfer vehicles and boats',
      RD: 'A prototype of AI trip planning on your own inventory',
    },
  },
}
