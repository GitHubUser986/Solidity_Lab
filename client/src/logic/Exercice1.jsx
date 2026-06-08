import { useState, useEffect } from "react";
import { Web3Provider } from "../components/Web3Provider";
import { BlockchainInfo }        from "../components/BlockchainInfo";
import { TransactionDetails }    from "../components/TransactionDetails";
import { useTransactionTracker } from "../hooks/useTransactionTracker";
import AddTwoNbsContract from "../contracts/AddTwoNbsContract.json";
import "../App.css";

function Ex1Content({ contract, web3Instance }) {
  const [n1, setN1] = useState(1);
  const [n2, setN2] = useState(2);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [res1, setRes1] = useState(null);
  const [res2, setRes2] = useState(null);

  const { txHashes, clearTxs, sendTx } = useTransactionTracker();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  async function callAddition1() {
    try {
      const result = await contract.methods.addition1().call();
      setRes1(result.toString());
    } catch (e) {
      setRes1("Erreur: " + e.message);
    }
  }

  async function callAddition2() {
    try {
      const result = await contract.methods.addition2(+a, +b).call();
      setRes2(result.toString());
    } catch (e) {
      setRes2("Erreur: " + e.message);
    }
  }

  return (
    <div className="fade-in ex-layout">
      {/* ── Left column: exercise cards ── */}
      <div className="ex-main">
        <div className="card">
          <div className="card-title">state variables</div>
          <div className="two-col">
            <div className="field-group">
              <div className="field-label">nombre1</div>
              <input type="number" value={n1} onChange={e => setN1(+e.target.value)} disabled />
            </div>
            <div className="field-group">
              <div className="field-label">nombre2</div>
              <input type="number" value={n2} onChange={e => setN2(+e.target.value)} disabled/>
            </div>
          </div>
          <span className="tag-pill tag-view">view</span>
          <button className="btn" style={{ marginTop: "0.8rem" }} onClick={callAddition1}>
            addition1()
          </button>
          {res1 !== null && (
            <div className="result-box">
              <div className="result-label">Result</div>
              <div className="result-value">{res1}</div>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-title">pure function — addition2(a, b)</div>
          <div className="two-col">
            <div className="field-group">
              <div className="field-label">a</div>
              <input type="number" value={a} onChange={e => setA(e.target.value)} placeholder="0" />
            </div>
            <div className="field-group">
              <div className="field-label">b</div>
              <input type="number" value={b} onChange={e => setB(e.target.value)} placeholder="0" />
            </div>
          </div>
          <span className="tag-pill tag-pure">pure</span>
          <button className="btn" style={{ marginTop: "0.8rem" }} onClick={callAddition2}>
            addition2()
          </button>
          {res2 !== null && (
            <div className="result-box">
              <div className="result-label">Result</div>
              <div className="result-value">{res2}</div>
            </div>
          )}
        </div>
      </div>

      {/* ── Right column: blockchain info ── */}
      <div className="ex-sidebar">
        <BlockchainInfo
          web3Instance={web3Instance}
          contract={contract}
          refreshTrigger={refreshTrigger}
        />
        <TransactionDetails
          web3Instance={web3Instance}
          contract={contract}
          contractName="MonContrat.sol"
          txHashes={txHashes}
          refreshTrigger={refreshTrigger}
        />
      </div>
    </div>
  );
}

function Ex1() {
  return (
    <Web3Provider
      artifact={AddTwoNbsContract}
      loadingNode={
        <div className="fade-in">
          <div className="card" style={{ borderColor: "var(--border)" }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--muted)" }}>
              ⏳ Connexion à Ganache...
            </div>
          </div>
        </div>
      }
      errorNode={error => (
        <div className="fade-in">
          <div className="card" style={{ borderColor: "var(--accent2)" }}>
            <div className="card-title" style={{ color: "var(--accent2)" }}>⚠ Erreur de connexion</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.6 }}>
              {error}
            </div>
          </div>
        </div>
      )}
    >
      {({ contract, web3Instance }) => <Ex1Content contract={contract} web3Instance={web3Instance}/>}
    </Web3Provider>
  );
}

export default Ex1;