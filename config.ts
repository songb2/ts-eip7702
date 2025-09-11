import { createPublicClient, createWalletClient, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'

// "Relay Account" that will be responsible for executing the EIP-7702 Contract Write, for example account[0] from Anvil
export const relay = privateKeyToAccount('0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80')

// local customiezed fork chain (Chain ID = 1)
const anvilFork = {
    id: 1,
    name: 'Anvil Mainnet Fork',
    network: 'anvil',
    nativeCurrency: {
      decimals: 18,
      name: 'Ether',
      symbol: 'ETH',
    },
    rpcUrls: {
      default: { http: ['http://127.0.0.1:8545'] },
    },
  }
  
export const walletClient = createWalletClient({
  account: relay,
  chain: anvilFork,
  transport: http('http://127.0.0.1:8545'),
})

// query state/event
export const publicClient = createPublicClient({
    chain: anvilFork,
    transport: http('http://127.0.0.1:8545'),
  })