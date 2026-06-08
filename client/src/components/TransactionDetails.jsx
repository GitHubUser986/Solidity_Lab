import { useState, useEffect } from "react";
import "./TransactionDetails.css";

/**
 * TransactionDetails
 *
 * Affiche la liste des transactions du dernier bloc avec pour chacune :
 *   Numéro, Expéditeur, Destinataire, Hash, Nonce, Montant (ETH),
 *   Frais (Gas price en Gwei), Limite de Gas, Gas utilisé,
 *   Solde après transaction, Statut, Bloc, Horodatage,
 *   Fonction appelée (4 premiers bytes), Nom du contrat
 *
 * Props:
 *   web3Instance      – instance Web3
 *   contractName      – nom du fichier .sol (ex: "Parite.sol")
 *   contract          – instance du contrat (pour matcher l'adresse)
 *   txHashes          – tableau de hashes à afficher (via useTransactionTracker)
 *   refreshTrigger    – force un rechargement
 */
export function TransactionDetails({
  web3Instance,
  contractName = "Contrat.sol",
  contract,
  txHashes = [],
  refreshTrigger,
}) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!web3Instance || txHashes.length === 0) return;

    async function fetchAll() {
      setLoading(true);
      try {
        const results = await Promise.all(
          txHashes.map(async (hash, i) => {
            const [tx, receipt, accounts, blockNumber] = await Promise.all([
              web3Instance.eth.getTransaction(hash),
              web3Instance.eth.getTransactionReceipt(hash),
              web3Instance.eth.getAccounts(),
              web3Instance.eth.getBlockNumber(),
            ]);

            // Solde après tx
            let balanceAfter = "N/A";
            if (tx?.from) {
              try {
                const wei = await web3Instance.eth.getBalance(tx.from, receipt?.blockNumber || "latest");
                balanceAfter =
                  parseFloat(web3Instance.utils.fromWei(wei, "ether")).toFixed(15) + " ETH";
              } catch { /* ignore */ }
            }

            // Timestamp du bloc
            let timestamp = "Date inconnue";
            if (receipt?.blockNumber) {
              try {
                const block = await web3Instance.eth.getBlock(receipt.blockNumber);
                if (block?.timestamp) {
                  timestamp = new Date(Number(block.timestamp) * 1000).toLocaleString("fr-FR");
                }
              } catch { /* ignore */ }
            }

            // Gas price en Gwei
            const gasPriceGwei = tx?.gasPrice
              ? (Number(tx.gasPrice) / 1e9).toFixed(9) + " Gwei"
              : "N/A";

            // Montant en ETH
            const valueEth = tx?.value
              ? parseFloat(web3Instance.utils.fromWei(tx.value, "ether")) + " ETH"
              : "0 ETH";

            // Fonction appelée (4 bytes du input)
            let fonctionAppelée = "N/A";
            if (tx?.input && tx.input !== "0x" && tx.input.length >= 10) {
              const sig = tx.input.slice(0, 10);
              // On essaie de matcher avec l'ABI du contrat si disponible
              if (contract?.options?.jsonInterface) {
                const fn = contract.options.jsonInterface.find(
                  (f) => f.type === "function" &&
                    web3Instance.utils.keccak256(
                      f.name + "(" + (f.inputs || []).map((inp) => inp.type).join(",") + ")"
                    ).slice(0, 10) === sig
                );
                if (fn) {
                  fonctionAppelée =
                    fn.name +
                    "(" +
                    (fn.inputs || []).map((inp) => inp.name + ": " + inp.type).join(", ") +
                    ")";
                } else {
                  fonctionAppelée = sig;
                }
              } else {
                fonctionAppelée = sig;
              }
            } else if (tx?.input === "0x") {
              fonctionAppelée = "transfer ETH";
            }

            const success =
              receipt?.status === true ||
              receipt?.status === 1n ||
              receipt?.status === 1;

            return {
              index: i + 1,
              expediteur: tx?.from || "N/A",
              destinataire: tx?.to || "N/A",
              hash: hash,
              nonce: tx?.nonce ?? "N/A",
              montant: valueEth,
              gasPrix: gasPriceGwei,
              gasLimit: tx?.gas ? Number(tx.gas).toLocaleString() : "N/A",
              gasUsed: receipt?.gasUsed ? Number(receipt.gasUsed).toLocaleString() : "N/A",
              balanceAfter,
              statut: receipt ? (success ? "Succès" : "Échec") : "En attente",
              statutOk: success,
              bloc: receipt?.blockNumber ? Number(receipt.blockNumber) : "N/A",
              horodatage: timestamp,
              fonction: fonctionAppelée,
              contrat: contractName,
            };
          })
        );
        setTransactions(results);
      } catch (e) {
        console.error("TransactionDetails error:", e);
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, [txHashes, web3Instance, contract, contractName, refreshTrigger]);

  if (txHashes.length === 0 && transactions.length === 0) return null;

  return (
    <div className="td-panel">
      <div className="td-panel-title">
        <span className="td-dot" />
        Transactions ({transactions.length})
        {loading && <span className="td-spinner" />}
      </div>

      {transactions.map((tx, i) => (
        <div key={i} className="td-tx-block">
          <div className="td-tx-header">Transaction #{tx.index}</div>
          <div className="td-tx-body">

            <TdRow label="Numéro"              value={tx.index} />
            <TdRow label="Expéditeur"          value={tx.expediteur}   isAddr />
            <TdRow label="Destinataire"        value={tx.destinataire} isAddr />
            <TdRow label="Hash"                value={tx.hash}         isAddr copyable />
            <TdRow label="Nonce"               value={tx.nonce} />
            <TdRow label="Montant"             value={tx.montant} />
            <TdRow label="Frais de transaction (Gas)" value={tx.gasPrix} />
            <TdRow label="Limite de Gas"       value={tx.gasLimit} />
            <TdRow label="Gas utilisé"         value={tx.gasUsed} />
            <TdRow label="Solde après transaction" value={tx.balanceAfter} />
            <TdRow
              label="Statut"
              value={tx.statut}
              className={tx.statutOk ? "td-val--ok" : "td-val--fail"}
            />
            <TdRow label="Bloc"                value={tx.bloc} />
            <TdRow label="Horodatage"          value={tx.horodatage} />
            <TdRow label="Fonction appelée"    value={tx.fonction}     isAddr />
            <TdRow label="Nom du contrat"      value={tx.contrat} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Helper row component ── */
function TdRow({ label, value, isAddr = false, copyable = false, className = "" }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(String(value)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  return (
    <div className="td-row">
      <span className="td-key">{label} :</span>
      <span className={`td-val ${isAddr ? "td-val--addr" : ""} ${className}`}>
        {String(value)}
        {copyable && (
          <button className="td-copy-btn" onClick={copy} title="Copier">
            {copied ? " ✓" : " ⧉"}
          </button>
        )}
      </span>
    </div>
  );
}