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
// Deployed EIP-7702 Contract Address on NeoX local vm
  export const contractAddress = '0x3E6573f43DbeEAB683086C215322Ce4274512739'