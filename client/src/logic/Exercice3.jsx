import { useState, useEffect } from "react";
import GestionDesChainesContract from "../contracts/GestionDesChainesContract.json";
import { Web3Provider } from "../components/Web3Provider";
import { BlockchainInfo } from "../components/BlockchainInfo";
import { TransactionDetails } from "../components/TransactionDetails";
import { useTransactionTracker } from "../hooks/useTransactionTracker";
import "../App.css";

function Ex3Content({ contract, web3Instance }) {
  const [accounts, setAccounts] = useState([]);
  const [message, setMessage] = useState("");
  const [input, setInput] = useState("");
  const [ca, setCa] = useState(""); const [cb, setCb] = useState("");
  const [concatWith, setConcatWith] = useState("");
  const [lenStr, setLenStr] = useState("");
  const [cmp1, setCmp1] = useState(""); const [cmp2, setCmp2] = useState("");
  const [results, setResults] = useState({});

  // ← Nouveau : tracker de transaction
  const { txHashes, clearTx, sendTx } = useTransactionTracker();
  // Trigger pour forcer BlockchainInfo à se rafraîchir après une tx
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const set = (k, v) => setResults(r => ({ ...r, [k]: v }));

useEffect(() => {
  async function load() {
    try {
      const accs = await web3Instance.eth.getAccounts();
      setAccounts(accs);
      
      const msg = await contract.methods.getMessage().call();
      setMessage(msg);
    } catch (error) {
      console.error("Failed to load contract data:", error);
      setMessage("Error loading initial contract state.");
    }
  }
  load();
}, [contract, web3Instance]);

  async function callSetMessage() {
    try {
      // ← sendTx() à la place de .send() direct
      await sendTx(
        contract.methods.setMessage(input).send({ from: accounts[0] })
      );
      setInput("");
      // Rafraîchit BlockchainInfo + recharge le message
      setRefreshTrigger(t => t + 1);
      const msg = await contract.methods.getMessage().call();
      setMessage(msg);
    } catch (e) {
      set("get", "Erreur: " + e.message);
    }
  }

  async function callGetMessage() {
    try {
      const result = await contract.methods.getMessage().call();
      set("get", result);
    } catch (e) { set("get", "Erreur: " + e.message); }
  }

  async function callConcatener() {
    try {
      const result = await contract.methods.concatener(ca, cb).call();
      set("concat", result);
    } catch (e) { set("concat", "Erreur: " + e.message); }
  }

  async function callConcatenerAvec() {
    try {
      const result = await contract.methods.concatenerAvec(concatWith).call();
      set("concatWith", result);
    } catch (e) { set("concatWith", "Erreur: " + e.message); }
  }

  async function callLongueur() {
    try {
      const result = await contract.methods.longueur(lenStr).call();
      set("len", result.toString());
    } catch (e) { set("len", "Erreur: " + e.message); }
  }

  async function callComparer() {
    try {
      const result = await contract.methods.comparer(cmp1, cmp2).call();
      set("cmp", result);
    } catch (e) { set("cmp", "Erreur: " + e.message); }
  }

  return (
    <div className="fade-in ex-layout">
      <div className="ex-main">
        <div className="card">
          <div className="card-title">variable d'état : message</div>
          <div className="address-badge">{message}</div>
          <hr className="divider" />
          <div className="field-group">
            <div className="field-label">setMessage(nouveauMessage)</div>
            <input type="text" value={input} onChange={e => setInput(e.target.value)} placeholder="Nouveau message..." />
          </div>
          <button className="btn" onClick={callSetMessage}>setMessage()</button>
          <button className="btn-ghost" style={{ marginTop: "0" }} onClick={callGetMessage}>getMessage()</button>
          {results.get !== undefined && <div className="result-box"><div className="result-label">getMessage</div><div className="result-value">{results.get}</div></div>}
        </div>

        <div className="card">
          <div className="card-title">concatener(a, b)</div>
          <div className="two-col">
            <div className="field-group"><div className="field-label">a</div><input type="text" value={ca} onChange={e => setCa(e.target.value)} placeholder="Hello " /></div>
            <div className="field-group"><div className="field-label">b</div><input type="text" value={cb} onChange={e => setCb(e.target.value)} placeholder="World" /></div>
          </div>
          <button className="btn" onClick={callConcatener}>concatener()</button>
          {results.concat !== undefined && <div className="result-box"><div className="result-label">Result</div><div className="result-value">{results.concat}</div></div>}
        </div>

        <div className="card">
          <div className="card-title">concatenerAvec(autre)</div>
          <div className="field-group"><div className="field-label">autre chaîne</div><input type="text" value={concatWith} onChange={e => setConcatWith(e.target.value)} placeholder="... monde!" /></div>
          <button className="btn" onClick={callConcatenerAvec}>concatenerAvec()</button>
          {results.concatWith !== undefined && <div className="result-box"><div className="result-label">Result</div><div className="result-value">{results.concatWith}</div></div>}
        </div>

        <div className="two-col">
          <div className="card">
            <div className="card-title">longueur(s)</div>
            <input type="text" value={lenStr} onChange={e => setLenStr(e.target.value)} placeholder="Chaîne..." />
            <button className="btn" style={{ marginTop: "0.8rem", width: "100%" }} onClick={callLongueur}>longueur()</button>
            {results.len !== undefined && <div className="result-box"><div className="result-label">bytes length</div><div className="result-value">{results.len}</div></div>}
          </div>
          <div className="card">
            <div className="card-title">comparer(a, b)</div>
            <input type="text" value={cmp1} onChange={e => setCmp1(e.target.value)} placeholder="chaîne 1" style={{ marginBottom: "0.5rem" }} />
            <input type="text" value={cmp2} onChange={e => setCmp2(e.target.value)} placeholder="chaîne 2" />
            <button className="btn" style={{ marginTop: "0.8rem", width: "100%" }} onClick={callComparer}>comparer()</button>
            {results.cmp !== undefined && <div className="result-box"><div className="result-label">Égales ?</div><div className={`result-value ${results.cmp ? "result-bool-true" : "result-bool-false"}`}>{results.cmp ? "true" : "false"}</div></div>}
          </div>
        </div>
      </div>

      <div className="ex-sidebar">
        <BlockchainInfo web3Instance={web3Instance} contract={contract} refreshTrigger={refreshTrigger} />
        <TransactionDetails web3Instance={web3Instance} contract={contract} contractName="GestionDesChainesContract.sol" txHashes={txHashes} onClear={clearTx} />
      </div>
    </div>
  );
}

function Ex3() {
  return (
    <Web3Provider artifact={GestionDesChainesContract}>
      {({ contract, web3Instance }) => <Ex3Content contract={contract} web3Instance={web3Instance} />}
    </Web3Provider>
  );
}

export default Ex3;