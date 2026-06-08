import { useState } from "react";
import { Web3Provider } from "../components/Web3Provider";
import { BlockchainInfo }        from "../components/BlockchainInfo";
import { TransactionDetails }    from "../components/TransactionDetails";
import { useTransactionTracker } from "../hooks/useTransactionTracker";
import ConvertEtherToWeiContract from "../contracts/ConvertEtherToWeiContract.json";
import "../App.css";

function Ex2Content({ contract, web3Instance }) {
  const [eth, setEth] = useState("");
  const [wei, setWei] = useState("");
  const [resWei, setResWei] = useState(null);
  const [resEth, setResEth] = useState(null);

  const { txHashes } = useTransactionTracker();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  async function callEtherEnWei() {
    try {
      const result = await contract.methods.etherToWei(eth).call();
      setResWei(result.toString());
    } catch (e) {
      setResWei("Valeur invalide: " + e.message);
    }
  }

  async function callWeiEnEther() {
    try {
      const result = await contract.methods.weiToEther(wei).call();
      setResEth(result.toString());
    } catch (e) {
      setResEth("Valeur invalide: " + e.message);
    }
  }

  return (
    <div className="fade-in ex-layout">
      <div className="ex-main">
        <div className="card">
          <div className="card-title">etherEnWei(montantEther)</div>
          <div className="field-group">
            <div className="field-label">montant en Ether</div>
            <input type="number" value={eth} onChange={e => setEth(e.target.value)} placeholder="ex: 2" />
          </div>
          <span className="tag-pill tag-pure">pure</span>
          <button className="btn" style={{ marginTop: "0.8rem" }} onClick={callEtherEnWei}>
            Convertir → Wei
          </button>
          {resWei !== null && <div className="result-box"><div className="result-label">Résultat en Wei</div><div className="result-value" style={{ fontSize: "0.95rem" }}>{resWei}</div></div>}
        </div>
        <div className="card">
          <div className="card-title">weiEnEther(montantWei)</div>
          <div className="field-group">
            <div className="field-label">montant en Wei</div>
            <input type="number" value={wei} onChange={e => setWei(e.target.value)} placeholder="ex: 2000000000000000000" />
          </div>
          <span className="tag-pill tag-pure">pure</span>
          <button className="btn" style={{ marginTop: "0.8rem" }} onClick={callWeiEnEther}>
            Convertir → Ether
          </button>
          {resEth !== null && <div className="result-box"><div className="result-label">Résultat en Ether</div><div className="result-value">{resEth}</div></div>}
        </div>
      </div>
      <div className="ex-sidebar">
        <BlockchainInfo web3Instance={web3Instance} contract={contract} refreshTrigger={refreshTrigger} />
        <TransactionDetails web3Instance={web3Instance} contract={contract} contractName="MonContrat.sol" txHashes={txHashes} refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
}

function Ex2() {
  return (
    <Web3Provider artifact={ConvertEtherToWeiContract}>
      {({ contract, web3Instance }) => <Ex2Content contract={contract} web3Instance={web3Instance} />}
    </Web3Provider>
  );
}

export default Ex2;