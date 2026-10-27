import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.30.1:0',
  releaseNotes: {
    en_US:
      'Initial release for StartOS, packaging Cert Warden 0.30.1. Full notes: https://github.com/gregtwallace/certwarden/releases/tag/v0.30.1',
    es_ES:
      'Lanzamiento inicial para StartOS, con Cert Warden 0.30.1. Notas completas: https://github.com/gregtwallace/certwarden/releases/tag/v0.30.1',
    de_DE:
      'Erstveröffentlichung für StartOS mit Cert Warden 0.30.1. Vollständige Hinweise: https://github.com/gregtwallace/certwarden/releases/tag/v0.30.1',
    pl_PL:
      'Pierwsze wydanie dla StartOS, z Cert Warden 0.30.1. Pełne informacje: https://github.com/gregtwallace/certwarden/releases/tag/v0.30.1',
    fr_FR:
      'Version initiale pour StartOS, avec Cert Warden 0.30.1. Notes complètes : https://github.com/gregtwallace/certwarden/releases/tag/v0.30.1',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
