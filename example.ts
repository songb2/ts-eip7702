import { privateKeyToAccount } from 'viem/accounts'
import { publicClient, walletClient } from './config'
import { abi, contractAddress } from './contract'
import { decodeEventLog } from 'viem'

// EOA to be delegated – private key from Anvil accounts, for example account[1] from Anvil
const eoa = privateKeyToAccount(
  '0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d'
)

console.log('EOA to be delegated address:', eoa.address)

async function main() {
  // 1️⃣ Sign authorization (EOA → Delegation contract)
  const authorization = await walletClient.signAuthorization({
    account: eoa,
    contractAddress,
  })
  console.log('Authorization signed ✅')

  // 2️⃣ Execute initialize() on Delegation via EOA
  const initTxHash = await walletClient.writeContract({
    abi,
    address: eoa.address,          // delegatee address
    authorizationList: [authorization],
    functionName: 'initialize',
  })
  console.log('Initialize Tx hash:', initTxHash)

  // Wait for transaction receipt
  const initReceipt = await publicClient.waitForTransactionReceipt({ hash: initTxHash , timeout: 600000})
  console.log('Initialize Tx receipt:', initReceipt)

  // Fetch and decode logs
  const initLogs = await publicClient.getLogs({
    address: eoa.address,
    fromBlock: initReceipt.blockNumber,
    toBlock: initReceipt.blockNumber,
  })

  const logEventAbi = abi.find(item => item.type === 'event' && item.name === 'Log')
  if (!logEventAbi) throw new Error('Log event ABI not found')

  console.log('--- Initialize() Decoded Logs ---')
  for (const log of initLogs) {
    const decoded = decodeEventLog({
      abi: [logEventAbi],
      data: log.data,
      topics: log.topics,
    })
    console.log(decoded)  // { message: "Hello, world!" }
  }

  // 3️⃣ Call ping() — no authorization required
  const pingTxHash = await walletClient.writeContract({
    abi,
    address: eoa.address,
    functionName: 'ping',
  })
  console.log('Ping Tx hash:', pingTxHash)

  // Wait for ping transaction receipt
  const pingReceipt = await publicClient.waitForTransactionReceipt({ hash: pingTxHash, timeout: 600000 })

  // Fetch and decode ping logs
  const pingLogs = await publicClient.getLogs({
    address: eoa.address,
    fromBlock: pingReceipt.blockNumber,
    toBlock: pingReceipt.blockNumber,
  })

  console.log('--- ping() Decoded Logs ---')
  for (const log of pingLogs) {
    const decoded = decodeEventLog({
      abi: [logEventAbi],
      data: log.data,
      topics: log.topics,
    })
    console.log(decoded)  // { message: "Pong!" }
  }
}

main().catch(console.error)
