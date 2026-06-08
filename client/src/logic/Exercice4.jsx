import { useState, useEffect } from "react";
import { Web3Provider } from "../components/Web3Provider";
import { BlockchainInfo }        from "../components/BlockchainInfo";
import { TransactionDetails }    from "../components/TransactionDetails";
import { useTransactionTracker } from "../hooks/useTransactionTracker";
import IsPositiveContract from "../contracts/IsPositiveContract.json";
import "../App.css";

function Ex4Content({ contract, web3Instance }) {
  const [val, setVal] = useState("");
  const [res, setRes] = useState(null);

  const { txHashes, clearTxs, sendTx } = useTransactionTracker();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  async function callEstPositif() {
    try {
      const result = await contract.methods.estPositif(val).call();
      setRes(result);
    } catch (e) {
      setRes(null);
    }
  }

  return (
    <div className="fade-in ex-layout">
      <div className="ex-main">
        <div className="card">
          <div className="card-title">estPositif(nombre)</div>
          <div className="field-group">
            <div className="field-label">entier (peut être négatif)</div>
            <input type="number" value={val} onChange={e => setVal(e.target.value)} placeholder="ex: -5 ou 12" />
          </div>
          <span className="tag-pill tag-pure">pure</span>
          <button className="btn" style={{ marginTop: "0.8rem" }} onClick={callEstPositif}>estPositif()</button>
          {res !== null && (
            <div className="result-box">
              <div className="result-label">Result</div>
              <div className={`result-value ${res ? "result-bool-true" : "result-bool-false"}`} style={{ fontSize: "1.8rem" }}>
                {res ? "true ✓" : "false ✗"}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: "0.4rem", fontFamily: "var(--mono)" }}>
                {+val > 0 ? `${val} est strictement positif` : +val === 0 ? `0 n'est pas positif` : `${val} est négatif`}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="ex-sidebar">
        <BlockchainInfo web3Instance={web3Instance} contract={contract} refreshTrigger={refreshTrigger} />
        <TransactionDetails web3Instance={web3Instance} contract={contract} contractName="MonContrat.sol" txHashes={txHashes} refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
}

function Ex4() {
  return (
    <Web3Provider artifact={IsPositiveContract}>
      {({ contract, web3Instance }) => <Ex4Content contract={contract} web3Instance={web3Instance}/>}
    </Web3Provider>
  );
}

export default Ex4;