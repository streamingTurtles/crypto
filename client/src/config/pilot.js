export const mainnetPilot =
  import.meta.env.VITE_APP_MODE === 'mainnet-pilot'

export const xrplNetwork = mainnetPilot ? 'Mainnet' : 'Testnet'