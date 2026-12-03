import { commercialMepOutline } from './commercialMep'
import { constructionOutline } from './construction'
import { industrialMepOutline } from './industrialMep'
import { growingBusinessesOutline } from './growingBusinesses'
import { aiCrmOutline } from './crm'
import { logisticsOutline, manufacturingOutline, oeeOutline, predictiveMaintenanceOutline, warehouseOutline } from './industrial'
import { aiAgentsOutline, customSoftwareOutline, mobileAppsOutline } from './smb'
import { tourismOutline, travelAgencyOutline } from './tourism'
import { fieldServiceOutline, hvacOutline } from './trades'
import type { PageOutline } from './types'

/** Every page outline; looked up by path for the FAQPage JSON-LD. */
export const OUTLINES: PageOutline[] = [
  fieldServiceOutline,
  hvacOutline,
  commercialMepOutline,
  industrialMepOutline,
  constructionOutline,
  growingBusinessesOutline,
  manufacturingOutline,
  predictiveMaintenanceOutline,
  oeeOutline,
  logisticsOutline,
  warehouseOutline,
  tourismOutline,
  travelAgencyOutline,
  customSoftwareOutline,
  aiCrmOutline,
  aiAgentsOutline,
  mobileAppsOutline,
]
