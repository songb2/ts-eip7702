import { createPublicClient, createWalletClient, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'

// "Relay Account" that will be responsible for executing the EIP-7702 Contract Write, for example account[0] from Anvil
export const relay = privateKeyToAccount('0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80')

console.log('Relay address:', relay.address)

const neoX = {
    id: 2312251829,
    name: 'NeoX',
    network: 'neoxtestpc',
    nativeCurrency: {
      decimals: 18,
      name: 'GAS',
      symbol: 'GAS',
    },
    rpcUrls: {
      default: { http: ['http://34.58.178.77:8569'] },
    },
  }
  
export const walletClient = createWalletClient({
  account: relay,
  chain: neoX,
  transport: http('http://34.58.178.77:8569'),
})

// query state/event
export const publicClient = createPublicClient({
    chain: neoX,
    transport: http('http://34.58.178.77:8569'),
  })