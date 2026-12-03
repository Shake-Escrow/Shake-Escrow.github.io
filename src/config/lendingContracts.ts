export interface MainnetContractEntry {
  id: string;
  name: string;
  roleKey: 'loanVault' | 'dvpExchange' | 'assetCollection' | 'enforcementLib' | 'metadataRenderer';
  address: string;
  explorerUrl: string;
  sourcifyUrl?: string;
}

export const BASE_MAINNET_CONTRACTS = {
  chainId: 8453,
  networkName: 'Base Mainnet',
  primary: [
    {
      id: 'base-loan-vault',
      name: 'ShakeCollateralLoans',
      roleKey: 'loanVault',
      address: '0x979D154d041A67ebcC833928359Cf9D08D741F61',
      explorerUrl: 'https://basescan.org/address/0x979D154d041A67ebcC833928359Cf9D08D741F61',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0x979D154d041A67ebcC833928359Cf9D08D741F61',
    },
    {
      id: 'base-dvp-exchange',
      name: 'DebtNoteDirectExchange',
      roleKey: 'dvpExchange',
      address: '0x2b92D813249Cad2916cbbE0DCaB3A5fa5f05C17E',
      explorerUrl: 'https://basescan.org/address/0x2b92D813249Cad2916cbbE0DCaB3A5fa5f05C17E',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0x2b92D813249Cad2916cbbE0DCaB3A5fa5f05C17E',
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
      id: 'base-enforcement-lib',
      name: 'LoanEnforcementLib',
      roleKey: 'enforcementLib',
      address: '0xf13562FBd706A4B77bEA15312f376E02c8782B52',
      explorerUrl: 'https://basescan.org/address/0xf13562FBd706A4B77bEA15312f376E02c8782B52',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0xf13562FBd706A4B77bEA15312f376E02c8782B52',
    },
    {
      id: 'base-metadata-renderer',
      name: 'NoteMetadataRenderer',
      roleKey: 'metadataRenderer',
      address: '0xB3bEd4363fbb9f60db422422fA28184500acF80c',
      explorerUrl: 'https://basescan.org/address/0xB3bEd4363fbb9f60db422422fA28184500acF80c',
      sourcifyUrl: 'https://sourcify.dev/#/lookup/0xB3bEd4363fbb9f60db422422fA28184500acF80c',
    },
  ] satisfies MainnetContractEntry[],
} as const;

export const TON_MAINNET_CONTRACTS = {
  networkId: -239,
  networkName: 'TON Mainnet',
  primary: [
    {
      id: 'ton-loan-vault',
      name: 'Shake Collateral Loans (TON)',
      roleKey: 'loanVault',
      address: 'EQDu_n5BDkymI4fon5T_UwjfR_7i-XFDbPVZ_imo6-YpXhQs',
      explorerUrl: 'https://tonviewer.com/EQDu_n5BDkymI4fon5T_UwjfR_7i-XFDbPVZ_imo6-YpXhQs',
    },
    {
      id: 'ton-dvp-exchange',
      name: 'Debt Note Direct Exchange (TON)',
      roleKey: 'dvpExchange',
      address: 'EQBc1erMNJ87IKz6wdtUH4Ev9erxn4Jf4QTghYm_opdDBVPH',
      explorerUrl: 'https://tonviewer.com/EQBc1erMNJ87IKz6wdtUH4Ev9erxn4Jf4QTghYm_opdDBVPH',
    },
    {
      id: 'ton-asset-nft',
      name: 'Shake Ownership NFT Collection (TON)',
      roleKey: 'assetCollection',
      address: 'EQAc6BN3CEa2AtKIe98fbn1cC9vKzhCvvsP9KuDyqt4W_cDt',
      explorerUrl: 'https://tonviewer.com/EQAc6BN3CEa2AtKIe98fbn1cC9vKzhCvvsP9KuDyqt4W_cDt',
    },
  ] satisfies MainnetContractEntry[],
} as const;
