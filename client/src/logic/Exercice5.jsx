import { useState, useEffect } from "react";
import { Web3Provider } from "../components/Web3Provider";
import { BlockchainInfo }        from "../components/BlockchainInfo";
import { TransactionDetails }    from "../components/TransactionDetails";
import { useTransactionTracker } from "../hooks/useTransactionTracker";
import PariteContract from "../contracts/PariteContract.json";
import "../App.css";

function Ex5Content({ contract, web3Instance }) {
  const [val, setVal] = useState("");
  const [res, setRes] = useState(null);

  const { txHashes, clearTxs, sendTx } = useTransactionTracker();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  async function callEstPair() {
    try {
      const result = await contract.methods.estPair(val).call();
      setRes({ pair: result });
    } catch (e) { setRes(null); }
  }

  async function callEstImpair() {
    try {
      const result = await contract.methods.estImpair(val).call();
      setRes({ impair: result });
    } catch (e) { setRes(null); }
  }

  return (
    <div className="fade-in ex-layout">
      <div className="ex-main">
        <div className="card">
          <div className="card-title">vérification de parité</div>
          <div className="field-group">
            <div className="field-label">nombre entier</div>
            <input type="number" value={val} onChange={e => setVal(e.target.value)} placeholder="ex: 7 ou 42" />
          </div>
          <button className="btn-ghost" onClick={callEstPair}>estPair()</button>
          <button className="btn" onClick={callEstImpair}>estImpair()</button>
          {res !== null && (
            <div className="result-box">
              <div className="result-label">Parité de {val}</div>
              <div className="result-value" style={{ fontSize: "1.5rem" }}>
                {res.pair !== undefined
                  ? <span className={res.pair ? "result-bool-true" : "result-bool-false"}>{res.pair ? "true — pair" : "false — impair"}</span>
                  : <span className={res.impair ? "result-bool-true" : "result-bool-false"}>{res.impair ? "true — impair" : "false — pair"}</span>}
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

function Ex5() {
  return (
    <Web3Provider artifact={PariteContract}>
      {({ contract, web3Instance }) => <Ex5Content contract={contract} web3Instance={web3Instance}/>}
    </Web3Provider>
  );
}

export default Ex5;