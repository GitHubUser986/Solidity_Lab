import { useState, useEffect } from "react";
import PaymentContract from "../contracts/PaymentContract.json";
import { Web3Provider } from "../components/Web3Provider";
import { BlockchainInfo } from "../components/BlockchainInfo";
import { TransactionDetails } from "../components/TransactionDetails";
import { useTransactionTracker } from "../hooks/useTransactionTracker";
import "../App.css";

function Ex8Content({ contract, web3Instance }) {
  const [accounts, setAccounts] = useState([]);
  const [recipient, setRecipient] = useState("");
  const [balance, setBalance] = useState(0);
  const [caller, setCaller] = useState("");
  const [amount, setAmount] = useState("");
  const [log, setLog] = useState([]);
  const [contractAddress, setContractAddress] = useState("");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { txHashes, clearTxs, sendTx } = useTransactionTracker();

  const addLog = (msg, ok = true) =>
    setLog(l => [{ msg, ok, t: new Date().toLocaleTimeString() }, ...l.slice(0, 4)]);

  useEffect(() => {
    async function load() {
      const accs = await web3Instance.eth.getAccounts();
      setAccounts(accs);
      setCaller(accs[0]);
      const rec = await contract.methods.recipient().call();
      setRecipient(rec);
      const addr = contract.options.address;
      setContractAddress(addr);
      const balWei = await contract.methods.getBalance(addr).call();
      setBalance(web3Instance.utils.fromWei(balWei, "ether"));
    }
    load();
  }, [contract, web3Instance]);

  async function refreshBalance() {
    const balWei = await contract.methods.getBalance(contractAddress).call();
    setBalance(web3Instance.utils.fromWei(balWei, "ether"));
  }

  async function receivePayment() {
    const v = parseFloat(amount);
    if (!v || v <= 0) { addLog("require failed: msg.value doit être > 0", false); return; }
    try {
      await sendTx(
        contract.methods.receivePayment().send({
          from: caller,
          value: web3Instance.utils.toWei(String(v), "ether"),
        })
      );
      addLog(`receivePayment() — +${v} ETH reçus`);
      setAmount("");
      setRefreshTrigger(t => t + 1);
      await refreshBalance();
    } catch (e) {
      addLog(`Erreur: ${e.message}`, false);
    }
  }

async function withdraw() {

  try {
    if (caller.toLowerCase() !== recipient.toLowerCase()) {

      setErrorMessage(
          "Seul le recipient peut retirer les fonds."
      );

      setShowErrorModal(true);

      return;
    }

    const tx = contract.methods.withdraw().send({
      from: caller
    });

    await sendTx(tx);

    addLog(`withdraw() — ETH transférés à ${recipient}`);

    await refreshBalance();

  } catch (e) {

    console.error("Withdraw error:", e);

    setErrorMessage(
      "Accès refusé : seul le recipient peut retirer."
    );

    setShowErrorModal(true);
  }
}

  return (
    <div className="fade-in ex-layout">
      <div className="ex-main">
        <div className="card">
          <div className="card-title">contrat Payment — état</div>
          <div className="field-label" style={{ marginBottom: "0.3rem" }}>recipient (address)</div>
          <div className="address-badge">{recipient || "—"}</div>
          <hr className="divider" />
          <div className="field-label">solde du contrat</div>
          <div className="balance-big">{balance} ETH</div>
        </div>

        <div className="card">
          <div className="card-title">receivePayment() <span className="tag-pill tag-payable">payable</span></div>
          <div className="field-group">
            <div className="field-label">msg.value (ETH à envoyer)</div>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="ex: 1.5" />
          </div>
          <button className="btn" onClick={receivePayment}>Envoyer paiement</button>
        </div>

        <div className="card">
          <div className="card-title">withdraw()</div>
          <div className="field-group">
            <div className="field-label">msg.sender (simuler un appelant)</div>
            <select
              value={caller}
              onChange={e => setCaller(e.target.value)}
              style={{ width: "100%", background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)", padding: "0.6rem 0.9rem", borderRadius: "8px", fontFamily: "var(--mono)", fontSize: "0.8rem" }}
            >
              {accounts.map((acc, i) => (
                <option key={acc} value={acc}>
                  {acc} {acc.toLowerCase() === recipient.toLowerCase() ? "(recipient ✓)" : `(compte ${i})`}
                </option>
              ))}
            </select>
          </div>
          <button className="btn" onClick={withdraw}>withdraw()</button>
        </div>

        {log.length > 0 && (
          <div className="card">
            <div className="card-title">transaction log</div>
            {log.map((l, i) => (
              <div key={i} className="list-item" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ color: l.ok ? "var(--accent3)" : "var(--accent2)", fontFamily: "var(--mono)", fontSize: "0.8rem" }}>{l.ok ? "✓" : "✗"} {l.msg}</span>
                <span style={{ color: "var(--muted)", fontSize: "0.7rem", fontFamily: "var(--mono)" }}>{l.t}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {showErrorModal && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2 style={{ color: "#ff4d4f" }}>
              Erreur
            </h2>

            <p style={{ marginTop: "1rem" }}>
              {errorMessage}
            </p>

            <button
              className="btn"
              onClick={() => setShowErrorModal(false)}
              style={{ marginTop: "1.5rem" }}
            >
              Fermer
            </button>

          </div>
        </div>
      )}
      <div className="ex-sidebar">
        <BlockchainInfo web3Instance={web3Instance} contract={contract} refreshTrigger={refreshTrigger} />
        <TransactionDetails web3Instance={web3Instance} contract={contract} contractName="Payment.sol" txHashes={txHashes} refreshTrigger={refreshTrigger} />
        {txHashes.length > 0 && (
          <button className="btn-ghost" style={{ marginBottom: "1rem" }} onClick={clearTxs}>
            Effacer les transactions
          </button>
        )}
      </div>
    </div>
    
  );
}

function Ex8() {
  return (
    <Web3Provider artifact={PaymentContract}>
      {({ contract, web3Instance }) => <Ex8Content contract={contract} web3Instance={web3Instance} />}
    </Web3Provider>
  );
}

export default Ex8;