import { useState, useEffect } from "react";
import { Web3Provider } from "../components/Web3Provider";
import { BlockchainInfo }        from "../components/BlockchainInfo";
import { TransactionDetails }    from "../components/TransactionDetails";
import { useTransactionTracker } from "../hooks/useTransactionTracker";
import TabAdditionContract from "../contracts/TabAdditionContract.json";
import "../App.css";

function Ex6Content({ contract, web3Instance }) {
  const [accounts, setAccounts] = useState([]);
  const [nombres, setNombres] = useState([]);
  const [newNum, setNewNum] = useState("");
  const [idx, setIdx] = useState("");
  const [elemRes, setElemRes] = useState(null);
  const [somme, setSomme] = useState(null);
  const [errMsg, setErrMsg] = useState("");

  const { txHashes, clearTxs, sendTx } = useTransactionTracker();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    async function load() {
      const accs = await web3Instance.eth.getAccounts();
      setAccounts(accs);
      await loadNombres(contract);
    }
    load();
  }, [contract, web3Instance]);

  async function loadNombres(c) {
    try {
      const result = await c.methods.afficherTableau().call();
      setNombres(result.map(Number));
    } catch {
      setNombres([]);
    }
  }

  async function callAjouter() {
    if (newNum === "") return;
    try {
      await contract.methods.ajouterNombre(newNum).send({ from: accounts[0] });
      setNewNum("");
      await loadNombres(contract);
    } catch (e) {
      setErrMsg("Erreur: " + e.message);
    }
  }

  async function callGetElement() {
    setErrMsg(""); setElemRes(null);
    try {
      const result = await contract.methods.getElement(idx).call();
      setElemRes(result.toString());
    } catch {
      setErrMsg("Erreur : indice hors limites du tableau");
    }
  }

  async function callCalculerSomme() {
    try {
      const result = await contract.methods.calculerSomme().call();
      setSomme(result.toString());
    } catch (e) {
      setSomme("Erreur: " + e.message);
    }
  }

  return (
    <div className="fade-in ex-layout">
    <div className="ex-main">
      <div className="card">
        <div className="card-title">tableau — nombres[]</div>
        {nombres.length === 0
          ? <div style={{ color: "var(--muted)", fontFamily: "var(--mono)", fontSize: "0.85rem" }}>tableau vide</div>
          : nombres.map((n, i) => (
            <div key={i} className="list-item">
              <span><span className="list-idx">[{i}]</span>{n}</span>
              <span className="list-val">{n}</span>
            </div>
          ))}
        <hr className="divider" />
        <div style={{ display: "flex", gap: "0.6rem", alignItems: "flex-end" }}>
          <div style={{ flex: 1 }}>
            <div className="field-label">ajouterNombre(n)</div>
            <input type="number" value={newNum} onChange={e => setNewNum(e.target.value)} placeholder="ex: 42" />
          </div>
          <button className="btn" onClick={callAjouter}>push()</button>
        </div>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-title">getElement(index)</div>
          <input type="number" value={idx} onChange={e => { setIdx(e.target.value); setErrMsg(""); setElemRes(null); }} placeholder="index" />
          <button className="btn" style={{ marginTop: "0.8rem", width: "100%" }} onClick={callGetElement}>getElement()</button>
          {errMsg && <div className="error-msg">{errMsg}</div>}
          {elemRes !== null && <div className="result-box"><div className="result-label">nombres[{idx}]</div><div className="result-value">{elemRes}</div></div>}
        </div>
        <div className="card">
          <div className="card-title">calculerSomme()</div>
          <div style={{ color: "var(--muted)", fontSize: "0.85rem", fontFamily: "var(--mono)", marginBottom: "1rem" }}>
            [{nombres.join(", ")}]
          </div>
          <button className="btn" style={{ width: "100%" }} onClick={callCalculerSomme}>calculerSomme()</button>
          {somme !== null && <div className="result-box"><div className="result-label">Somme</div><div className="result-value" style={{ fontSize: "1.8rem" }}>{somme}</div></div>}
        </div>
      </div>
      </div>
      <div className="ex-sidebar">
        <BlockchainInfo
        web3Instance={web3Instance}
        contract={contract}
        refreshTrigger={refreshTrigger}/>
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

function Ex6() {
  return (
    <Web3Provider artifact={TabAdditionContract}>
      {({ contract, web3Instance }) => <Ex6Content contract={contract} web3Instance={web3Instance} />}
    </Web3Provider>
  );
}

export default Ex6;