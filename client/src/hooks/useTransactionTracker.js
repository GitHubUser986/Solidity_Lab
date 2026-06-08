import { useState, useCallback } from "react";

/**
 * useTransactionTracker
 *
 * Capture les hashes de toutes les transactions envoyées dans la session.
 *
 * Usage :
 *   const { txHashes, clearTxs, sendTx } = useTransactionTracker();
 *
 *   // Wrapper autour de contract.methods.xxx().send(...)
 *   await sendTx(
 *     contract.methods.maFonction(arg).send({ from: accounts[0] })
 *   );
 *
 * Retourne :
 *   txHashes  – tableau des hashes de toutes les tx de la session
 *   clearTxs  – vide le tableau
 *   sendTx    – wrapper PromiEvent qui capture le hash automatiquement
 */
export function useTransactionTracker() {
  const [txHashes, setTxHashes] = useState([]);

  const clearTxs = useCallback(() => setTxHashes([]), []);

  const sendTx = useCallback((promiEvent) => {
    return new Promise((resolve, reject) => {
      promiEvent
        .on("transactionHash", (hash) => {
          // Ajoute le hash en tête de liste (plus récent en premier)
          setTxHashes((prev) => [hash, ...prev]);
        })
        .on("receipt", (receipt) => {
          // Met à jour le hash si le reçu en fournit un différent
          if (receipt.transactionHash) {
            setTxHashes((prev) =>
              prev.map((h, i) => (i === 0 ? receipt.transactionHash : h))
            );
          }
          resolve(receipt);
        })
        .on("error", (error) => {
          reject(error);
        });
    });
  }, []);

  return { txHashes, clearTxs, sendTx };
}