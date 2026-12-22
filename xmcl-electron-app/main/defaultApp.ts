import defaultUrl from '@renderer/index.html'
import { InstalledAppManifest } from '@xmcl/runtime-api'
import uchihaIcon from '../../icons/uchiha.webp'
import { HAS_DEV_SERVER, HOST } from './constant'

const manifest: InstalledAppManifest = {
  name: 'UCHIHA LAUNCHER',
  description: 'The official UCHIHA LAUNCHER interface',
  url: HAS_DEV_SERVER ? defaultUrl : `http://${HOST}/index.html`,
  backgroundColor: '0x424242',
  minWidth: 800,
  minHeight: 400,
  vibrancy: false,
  iconSets: {
    icon: uchihaIcon,
    darkIcon: uchihaIcon,

    trayIcon: uchihaIcon,
    darkTrayIcon: uchihaIcon,

    dockIcon: uchihaIcon,
    darkDockIcon: uchihaIcon,
  },
  screenshots: [],
  ratio: false,
  iconUrls: {
    icon: uchihaIcon,
    darkIcon: uchihaIcon,

    trayIcon: uchihaIcon,
    darkTrayIcon: uchihaIcon,

    dockIcon: uchihaIcon,
    darkDockIcon: uchihaIcon,
  },
  defaultWidth: 1200,
  defaultHeight: 720
}

export default manifest
