export interface MainnetContractEntry {
  id: string;
  name: string;
  roleKey:
    | 'loanVault'
    | 'murabahaVault'
    | 'dvpExchange'
    | 'assetCollection'
    | 'enforcementLib'
    | 'enforcementLibV1'
    | 'metadataRenderer'
    | 'murabahaRenderer'
    | 'legacyLoanVault'
    | 'legacyMurabahaVault'
    | 'legacyDvpExchange';
  address: string;
  explorerUrl: string;
  sourcifyUrl?: string;
}

export const BASE_MAINNET_CONTRACTS = {
  chainId: 8453,
  networkName: 'Base Mainnet',
  primary: [
    {
      id: 'base-loan-vault-v2',
      name: 'ShakeCollateralLoans (v2)',
      roleKey: 'loanVault',
      address: '0x2Aa542FE28176B091bCF9B630e5570dd5F6d711d',
      explorerUrl: 'https://basescan.org/address/0x2Aa542FE28176B091bCF9B630e5570dd5F6d711d',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0x2Aa542FE28176B091bCF9B630e5570dd5F6d711d',
    },
    {
      id: 'base-murabaha-vault-v2',
      name: 'ShakeMurabahaVaultV2',
      roleKey: 'murabahaVault',
      address: '0x6F0a7dcC4d5a6Fb36dcb523C8Ac0277280C48FE3',
      explorerUrl: 'https://basescan.org/address/0x6F0a7dcC4d5a6Fb36dcb523C8Ac0277280C48FE3',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0x6F0a7dcC4d5a6Fb36dcb523C8Ac0277280C48FE3',
    },
    {
      id: 'base-dvp-exchange-v2',
      name: 'DebtNoteDirectExchangeV2',
      roleKey: 'dvpExchange',
      address: '0xf8152b1bb73EE29A8C7573F630735BDefcf53AD9',
      explorerUrl: 'https://basescan.org/address/0xf8152b1bb73EE29A8C7573F630735BDefcf53AD9',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0xf8152b1bb73EE29A8C7573F630735BDefcf53AD9',
    },
    {
      id: 'base-asset-nft',
      name: 'ShakeAssetNFT',
      roleKey: 'assetCollection',
      address: '0x5C9F118ED020aD94c54CBE8D5E52Ce2909968C48',
      explorerUrl: 'https://basescan.org/address/0x5C9F118ED020aD94c54CBE8D5E52Ce2909968C48',
    },
  ] satisfies MainnetContractEntry[],
  supporting: [
    {
      id: 'base-enforcement-lib-v2',
      name: 'LoanEnforcementLib (v2)',
      roleKey: 'enforcementLib',
      address: '0xA08ea8217241Cd57e6cF941108cfA294D631546c',
      explorerUrl: 'https://basescan.org/address/0xA08ea8217241Cd57e6cF941108cfA294D631546c',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0xA08ea8217241Cd57e6cF941108cfA294D631546c',
    },
    {
      id: 'base-metadata-renderer-v2',
      name: 'NoteMetadataRenderer (v2)',
      roleKey: 'metadataRenderer',
      address: '0x5Ff0f84598716fF23e3044a9191c2da4eC055544',
      explorerUrl: 'https://basescan.org/address/0x5Ff0f84598716fF23e3044a9191c2da4eC055544',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0x5Ff0f84598716fF23e3044a9191c2da4eC055544',
    },
    {
      id: 'base-murabaha-renderer',
      name: 'MurabahaNoteRenderer',
      roleKey: 'murabahaRenderer',
      address: '0xB392d380Fa9B8BcEA5be2CF1b62eF13c8dC28045',
      explorerUrl: 'https://basescan.org/address/0xB392d380Fa9B8BcEA5be2CF1b62eF13c8dC28045',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0xB392d380Fa9B8BcEA5be2CF1b62eF13c8dC28045',
    },
    {
      id: 'base-enforcement-lib-v1',
      name: 'LoanEnforcementLib (v1 / Murabaha)',
      roleKey: 'enforcementLibV1',
      address: '0xf13562FBd706A4B77bEA15312f376E02c8782B52',
      explorerUrl: 'https://basescan.org/address/0xf13562FBd706A4B77bEA15312f376E02c8782B52',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0xf13562FBd706A4B77bEA15312f376E02c8782B52',
    },
  ] satisfies MainnetContractEntry[],
  legacy: [
    {
      id: 'base-loan-vault-v1',
      name: 'ShakeCollateralLoans (v1)',
      roleKey: 'legacyLoanVault',
      address: '0x979D154d041A67ebcC833928359Cf9D08D741F61',
      explorerUrl: 'https://basescan.org/address/0x979D154d041A67ebcC833928359Cf9D08D741F61',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0x979D154d041A67ebcC833928359Cf9D08D741F61',
    },
    {
      id: 'base-murabaha-vault-v1',
      name: 'ShakeMurabahaVault (v1)',
      roleKey: 'legacyMurabahaVault',
      address: '0x793415c0a2B774021bF2Fce342C9866312a786D0',
      explorerUrl: 'https://basescan.org/address/0x793415c0a2B774021bF2Fce342C9866312a786D0',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0x793415c0a2B774021bF2Fce342C9866312a786D0',
    },
    {
      id: 'base-dvp-exchange-v1',
      name: 'DebtNoteDirectExchange (v1)',
      roleKey: 'legacyDvpExchange',
      address: '0x2b92D813249Cad2916cbbE0DCaB3A5fa5f05C17E',
      explorerUrl: 'https://basescan.org/address/0x2b92D813249Cad2916cbbE0DCaB3A5fa5f05C17E',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0x2b92D813249Cad2916cbbE0DCaB3A5fa5f05C17E',
    },
  ] satisfies MainnetContractEntry[],
} as const;

export const TON_MAINNET_CONTRACTS = {
  networkId: -239,
  networkName: 'TON Mainnet',
  primary: [
    {
      id: 'ton-loan-vault-v2',
      name: 'ShakeLoanCollectionTON (v2)',
      roleKey: 'loanVault',
      address: 'EQDcX-zKrzyEf4qdIfakKeusEKkH4ZdmOxVH_pB5IhGURqqc',
      explorerUrl: 'https://tonviewer.com/EQDcX-zKrzyEf4qdIfakKeusEKkH4ZdmOxVH_pB5IhGURqqc',
    },
    {
      id: 'ton-murabaha-vault-v2',
      name: 'ShakeMurabahaCollectionV2TON',
      roleKey: 'murabahaVault',
      address: 'EQAZc8j4WKxmrMsYMH383nxX4sC7OU4Ct_nJn7zVxxZa4DFk',
      explorerUrl: 'https://tonviewer.com/EQAZc8j4WKxmrMsYMH383nxX4sC7OU4Ct_nJn7zVxxZa4DFk',
    },
    {
      id: 'ton-dvp-exchange-v2',
      name: 'DebtNoteDirectExchangeTON',
      roleKey: 'dvpExchange',
      address: 'EQANy5b2h2KA9VWf1gfcxWR5fLrUtVG_ANkb9sCLIuoRzrmc',
      explorerUrl: 'https://tonviewer.com/EQANy5b2h2KA9VWf1gfcxWR5fLrUtVG_ANkb9sCLIuoRzrmc',
    },
    {
      id: 'ton-asset-nft',
      name: 'Shake Ownership NFT Collection (TON)',
      roleKey: 'assetCollection',
      address: 'EQAc6BN3CEa2AtKIe98fbn1cC9vKzhCvvsP9KuDyqt4W_cDt',
      explorerUrl: 'https://tonviewer.com/EQAc6BN3CEa2AtKIe98fbn1cC9vKzhCvvsP9KuDyqt4W_cDt',
    },
  ] satisfies MainnetContractEntry[],
  legacy: [
    {
      id: 'ton-loan-vault-v1',
      name: 'Shake Collateral Loans (TON v1)',
      roleKey: 'legacyLoanVault',
      address: 'EQDu_n5BDkymI4fon5T_UwjfR_7i-XFDbPVZ_imo6-YpXhQs',
      explorerUrl: 'https://tonviewer.com/EQDu_n5BDkymI4fon5T_UwjfR_7i-XFDbPVZ_imo6-YpXhQs',
    },
    {
      id: 'ton-murabaha-vault-v1',
      name: 'ShakeMurabahaCollectionTON (v1)',
      roleKey: 'legacyMurabahaVault',
      address: 'EQCFVF8HUZYWG-BMEsLh_dcT-3KrtRiucW4TtC-D9okQ2Y4I',
      explorerUrl: 'https://tonviewer.com/EQCFVF8HUZYWG-BMEsLh_dcT-3KrtRiucW4TtC-D9okQ2Y4I',
    },
    {
      id: 'ton-dvp-exchange-v1',
      name: 'Debt Note Direct Exchange (TON v1)',
      roleKey: 'legacyDvpExchange',
      address: 'EQBc1erMNJ87IKz6wdtUH4Ev9erxn4Jf4QTghYm_opdDBVPH',
      explorerUrl: 'https://tonviewer.com/EQBc1erMNJ87IKz6wdtUH4Ev9erxn4Jf4QTghYm_opdDBVPH',
    },
  ] satisfies MainnetContractEntry[],
} as const;

export const SHARIAH_SAFE_GOVERNANCE = {
  name: '2-of-2 Safe Multisig (Base Mainnet & Sepolia)',
  address: '0xF99Ca5421f525680ad8B6D8394C0258a6C2A8eDc',
  explorerUrl: 'https://basescan.org/address/0xF99Ca5421f525680ad8B6D8394C0258a6C2A8eDc',
} as const;

export const SHARIAH_CHARITY_WALLETS = {
  beneficiaryName: 'Autism Speaks Inc.',
  beneficiaryEin: '20-2329938',
  base: {
    id: 'shariah-charity-base',
    network: 'Base Mainnet',
    address: '0x7d6A2D9Aed98B6c206b3D5F4B131C8905eDC21e3',
    explorerUrl: 'https://basescan.org/address/0x7d6A2D9Aed98B6c206b3D5F4B131C8905eDC21e3',
  },
  ton: {
    id: 'shariah-charity-ton',
    network: 'TON Mainnet',
    address: 'UQDowSZrpX6Etv8-0GiADAT1JkgIuMNin6Oeu_sJNjJ1T9SE',
    explorerUrl: 'https://tonviewer.com/UQDowSZrpX6Etv8-0GiADAT1JkgIuMNin6Oeu_sJNjJ1T9SE',
  },
} as const;
