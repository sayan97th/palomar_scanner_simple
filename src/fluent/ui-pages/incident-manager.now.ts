import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import incidentPage from '../../client/index.html'

UiPage({
    $id: Now.ID['incident-manager-page'],
    endpoint: 'x_2352902_palscan_palomar_scanner_simple.do',
    description: 'Palomar Scanner Simple UI Page',
    category: 'general',
    html: incidentPage,
    direct: true,
})
