import { useState, useEffect, useCallback } from "react";
import "./BlockchainInfo.css";

/**
 * BlockchainInfo
 *
 * Affiche :
 *   - Infos du réseau (URL, ID)
 *   - Infos du contrat (adresse, compte connecté)
 *   - Infos du dernier bloc (n°, hash, timestamp, parentHash, nonce,
 *     transactions, miner, difficulty, gasLimit, gasUsed, size)
 *
 * Props:
 *   web3Instance    – instance Web3
 *   contract        – instance du contrat (contract.options.address)
 *   rpcUrl          – URL RPC (défaut Ganache)
 *   refreshTrigger  – changer cette valeur force un rafraîchissement
 */
export function BlockchainInfo({
  web3Instance,
  contract,
  rpcUrl = "HTTP://127.0.0.1:7545",
  refreshTrigger,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!web3Instance) return;
    try {
      setLoading(true);
      const [accounts, networkId, blockNumber] = await Promise.all([
        web3Instance.eth.getAccounts(),
        web3Instance.eth.net.getId(),
        web3Instance.eth.getBlockNumber(),
      ]);

      const block = await web3Instance.eth.getBlock(blockNumber);

      const timestamp =
        block && block.timestamp
          ? new Date(Number(block.timestamp) * 1000).toLocaleString("fr-FR")
          : "N/A";

      setData({
        // Réseau
        url: rpcUrl,
        networkId: Number(networkId),
        // Contrat
        contractAddress: contract?.options?.address || "N/A",
        account: accounts[0] || "N/A",
        // Bloc
        blockNumber: Number(blockNumber),
        blockHash: block?.hash || "N/A",
        blockTimestamp: timestamp,
        parentHash: block?.parentHash || "N/A",
        nonce: block?.nonce ?? "N/A",
        txCount: block?.transactions?.length ?? 0,
        miner: block?.miner || "N/A",
        difficulty: block?.difficulty?.toString() ?? "N/A",
        gasLimit: Number(block?.gasLimit ?? 0).toLocaleString(),
        gasUsed: Number(block?.gasUsed ?? 0).toLocaleString(),
        size: block?.size ?? "N/A",
      });
    } catch (e) {
      console.error("BlockchainInfo error:", e);
    } finally {
      setLoading(false);
    }
  }, [web3Instance, contract, rpcUrl]);

  useEffect(() => { load(); }, [load, refreshTrigger]);

  useEffect(() => {
    const id = setInterval(load, 5000);
    return () => clearInterval(id);
  }, [load]);

  if (loading && !data) {
    return (
      <div className="bi-panel">
        <div className="bi-panel-title">
          <span className="bi-dot bi-dot--pulse" /> Blockchain
        </div>
        <div className="bi-skeleton-lines">
          <div className="bi-skel" style={{ width: "70%" }} />
          <div className="bi-skel" style={{ width: "50%" }} />
          <div className="bi-skel" style={{ width: "85%" }} />
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="bi-panel">
      <div className="bi-panel-title">
        <span className="bi-dot bi-dot--live" />
        Blockchain
        <button className="bi-refresh-btn" onClick={load} title="Rafraîchir">⟳</button>
      </div>

      <div className="bi-section">
        <div className="bi-section-title">Infos du réseau :</div>
        <div className="bi-section-body">
          <div className="bi-row">
            <span className="bi-key">URL :</span>
            <span className="bi-val bi-val--url">{data.url}</span>
          </div>
          <div className="bi-row">
            <span className="bi-key">ID :</span>
            <span className="bi-val bi-val--url">{data.networkId}</span>
          </div>
        </div>
      </div>

      <div className="bi-section">
        <div className="bi-section-title">Infos du contrat :</div>
        <div className="bi-section-body">
          <div className="bi-row bi-row--col">
            <span className="bi-key">Adresse :</span>
            <span className="bi-val bi-val--addr">{data.contractAddress}</span>
          </div>
          <div className="bi-row bi-row--col">
            <span className="bi-key">Compte :</span>
            <span className="bi-val bi-val--addr">{data.account}</span>
          </div>
        </div>
      </div>

      <div className="bi-section">
        <div className="bi-section-title">Infos du dernier bloc :</div>
        <div className="bi-section-body">
          <div className="bi-row">
            <span className="bi-key">N° :</span>
            <span className="bi-val bi-val--url">#{data.blockNumber}</span>
          </div>
          <div className="bi-row bi-row--col">
            <span className="bi-key">Hash :</span>
            <span className="bi-val bi-val--addr">{data.blockHash}</span>
          </div>
          <div className="bi-row">
            <span className="bi-key">Timestamp :</span>
            <span className="bi-val bi-val--url">{data.blockTimestamp}</span>
          </div>
          <div className="bi-row bi-row--col">
            <span className="bi-key">parentHash :</span>
            <span className="bi-val bi-val--addr">{data.parentHash}</span>
          </div>
          <div className="bi-row">
            <span className="bi-key">nonce :</span>
            <span className="bi-val bi-val--url">{data.nonce}</span>
          </div>
          <div className="bi-row">
            <span className="bi-key">transactions :</span>
            <span className="bi-val bi-val--url">{data.txCount}</span>
          </div>
          <div className="bi-row bi-row--col">
            <span className="bi-key">miner :</span>
            <span className="bi-val bi-val--addr">{data.miner}</span>
          </div>
          <div className="bi-row">
            <span className="bi-key">difficulty :</span>
            <span className="bi-val bi-val--url">{data.difficulty}</span>
          </div>
          <div className="bi-row">
            <span className="bi-key">gasLimit :</span>
            <span className="bi-val bi-val--url">{data.gasLimit}</span>
          </div>
          <div className="bi-row">
            <span className="bi-key">gasUsed :</span>
            <span className="bi-val bi-val--url">{data.gasUsed}</span>
          </div>
          <div className="bi-row">
            <span className="bi-key">size :</span>
            <span className="bi-val bi-val--url">{data.size}</span>
          </div>
        </div>
      </div>
    </div>
  );
}