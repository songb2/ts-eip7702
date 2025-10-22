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
// Deployed EIP-7702 Contract Address on NeoX local network
  export const contractAddress = '0x996Ec4fEc1DCb3344836c72bE6Eec831c602Ce66'