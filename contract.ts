export const abi = [
    {
      "type": "function",
      "name": "initialize",
      "stateMutability": "payable",
      "inputs": [],
      "outputs": []
    },
    {
      "type": "function",
      "name": "ping",
      "stateMutability": "nonpayable",
      "inputs": [],
      "outputs": []
    },
    {
      "type": "event",
      "name": "Log",
      "inputs": [{ "name": "message", "type": "string", "indexed": false }],
      "anonymous": false
    }
  ]
// Deployed EIP-7702 Contract Address on Anvil Mainnet Fork
  export const contractAddress = '0xD946246695A9259F3B33a78629026F61B3Ab40aF'