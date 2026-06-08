import { useState, useEffect } from "react";
import { Web3Provider } from "../components/Web3Provider";
import { BlockchainInfo }        from "../components/BlockchainInfo";
import { TransactionDetails }    from "../components/TransactionDetails";
import { useTransactionTracker } from "../hooks/useTransactionTracker";
import RectangleContract from "../contracts/RectangleContract.json";
import "../App.css";

function Ex7Content({ contract, web3Instance }) {
  const [accounts, setAccounts] = useState([]);
  const [x, setX] = useState(0); 
  const [y, setY] = useState(0);
  const [lo, setLo] = useState(5); 
  const [la, setLa] = useState(3);
  const [dx, setDx] = useState(""); 
  const [dy, setDy] = useState("");
  const [info, setInfo] = useState(null);

  const { txHashes, clearTxs, sendTx } = useTransactionTracker();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    async function load() {
      const accs = await web3Instance.eth.getAccounts();
      setAccounts(accs);
      try {
        const posX = await contract.methods.x().call();
        const posY = await contract.methods.y().call();
        const longueur = await contract.methods.lo().call();
        const largeur = await contract.methods.la().call();
        setX(Number(posX)); setY(Number(posY));
        setLo(Number(longueur)); setLa(Number(largeur));
      } catch { /* getters may not exist — keep defaults */ }
    }
    load();
  }, [contract, web3Instance]);

  async function callDeplacer() {
    try {
      await contract.methods.deplacerForme(dx || 0, dy || 0).send({ from: accounts[0] });
      setDx(""); setDy("");
      try {
        const posX = await contract.methods.x().call();
        const posY = await contract.methods.y().call();
        setX(Number(posX)); setY(Number(posY));
      } catch { }
    } catch (e) { setInfo("Erreur: " + e.message); }
  }

  async function callSurface() {
    try {
      const result = await contract.methods.surface().call();
      setInfo(`Surface = ${lo} × ${la} = ${result}`);
    } catch (e) { setInfo("Erreur: " + e.message); }
  }

  async function callAfficheInfosRect() {
    try {
      const result = await contract.methods.afficheInfos().call();
      setInfo(result);
    } catch (e) { setInfo("Erreur: " + e.message); }
  }

  async function callAfficheLoLa() {
    try {
      const result = await contract.methods.afficheLoLa().call();
      setInfo(`lo = ${result[0]}, la = ${result[1]}`);
    } catch (e) { setInfo("Erreur: " + e.message); }
  }

  async function callAfficheXY() {
    try {
      const result = await contract.methods.afficheXY().call();
      setInfo(`x = ${result[0]}, y = ${result[1]}`);
    } catch (e) { setInfo("Erreur: " + e.message); }
  }

  return (
    <div className="fade-in ex-layout">
      <div className="ex-main">
        <div className="card">
          <div className="card-title">contrat abstrait — Forme</div>
          <div style={{ display: "flex", gap: "2rem", marginBottom: "1rem" }}>
            <div><div className="field-label">x</div><div style={{ fontFamily: "var(--mono)", fontSize: "1.4rem", color: "var(--accent)" }}>{x}</div></div>
            <div><div className="field-label">y</div><div style={{ fontFamily: "var(--mono)", fontSize: "1.4rem", color: "var(--accent)" }}>{y}</div></div>
          </div>
          <div style={{ display: "flex", gap: "0.6rem", alignItems: "flex-end", flexWrap: "wrap" }}>
            <div><div className="field-label">dx</div><input type="number" value={dx} onChange={e => setDx(e.target.value)} placeholder="0" style={{ width: "90px" }} /></div>
            <div><div className="field-label">dy</div><input type="number" value={dy} onChange={e => setDy(e.target.value)} placeholder="0" style={{ width: "90px" }} /></div>
            <button className="btn" onClick={callDeplacer}>deplacerForme()</button>
          </div>
        </div>
        <div className="card">
          <div className="card-title">contrat Rectangle — hérite de Forme</div>
          <div className="two-col">
            <div className="field-group"><div className="field-label">longueur (lo)</div><input type="number" value={lo} onChange={e => setLo(+e.target.value)} /></div>
            <div className="field-group"><div className="field-label">largeur (la)</div><input type="number" value={la} onChange={e => setLa(+e.target.value)} /></div>
          </div>
          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            <button className="btn" onClick={callSurface}>surface()</button>
            <button className="btn-ghost" onClick={callAfficheInfosRect}>afficheInfos() — Rectangle</button>
            <button className="btn-ghost" onClick={callAfficheLoLa}>afficheLoLa()</button>
            <button className="btn-ghost" onClick={callAfficheXY}>afficheXY()</button>
          </div>
          {info && <div className="result-box"><div className="result-label">Output</div><div className="result-value" style={{ fontSize: "1rem" }}>{info}</div></div>}
        </div>
      </div>
      <div className="ex-sidebar">
        <BlockchainInfo web3Instance={web3Instance} contract={contract} refreshTrigger={refreshTrigger} />
        <TransactionDetails web3Instance={web3Instance} contract={contract} contractName="MonContrat.sol" txHashes={txHashes} refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
}

function Ex7() {
  return (
    <Web3Provider artifact={RectangleContract}>
      {({ contract, web3Instance }) => <Ex7Content contract={contract} web3Instance={web3Instance} />}
    </Web3Provider>
  );
}

export default Ex7;