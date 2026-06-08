import React from "react";
import { useWeb3Contract } from "../hooks/useWeb3Contract";

/**
 * Web3Provider
 *
 * Renders children only once the contract is ready.
 * Passes `web3Instance` and `contract` as render props.
 *
 * Usage:
 *   <Web3Provider artifact={MyContract}>
 *     {({ web3Instance, contract }) => <MyApp contract={contract} />}
 *   </Web3Provider>
 *
 * Optional props:
 *   rpcUrl        – override the default Ganache URL
 *   loadingNode   – custom loading UI
 *   errorNode     – custom error UI (receives `error` string)
 */
export function Web3Provider({
  artifact,
  rpcUrl,
  children,
  loadingNode = <p>Connecting to blockchain…</p>,
  errorNode,
}) {
  const { web3Instance, contract, error, loading } = useWeb3Contract(
    artifact,
    rpcUrl
  );

  if (loading) return loadingNode;

  if (error) {
    return errorNode ? (
      errorNode(error)
    ) : (
      <div style={{ color: "red" }}>
        <strong>Web3 connection error:</strong>
        <pre>{error}</pre>
      </div>
    );
  }

  return typeof children === "function"
    ? children({ web3Instance, contract })
    : children;
}