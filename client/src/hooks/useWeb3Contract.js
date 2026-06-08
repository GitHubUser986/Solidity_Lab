import { useState, useEffect } from "react";
import web3 from "web3";

/**
 * useWeb3Contract
 *
 * @param {object} contractArtifact  - Truffle-compiled JSON artifact (e.g. AddTwoNbsContract)
 * @param {string} [rpcUrl]          - RPC endpoint (default: Ganache local)
 * @returns {{ web3Instance, contract, error, loading }}
 */
export function useWeb3Contract(
  contractArtifact,
  rpcUrl = "HTTP://127.0.0.1:7545"
) {
  const [web3Instance, setWeb3Instance] = useState(null);
  const [contract, setContract] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!contractArtifact) {
      setError("No contract artifact provided.");
      setLoading(false);
      return;
    }

    const provider = new web3.providers.HttpProvider(rpcUrl);

    async function init() {
      try {
        const instance = new web3(provider);
        const networkId = await instance.eth.net.getId();
        const deployedNetwork = contractArtifact.networks[networkId];

        if (!deployedNetwork) {
          setError(
            `Contract not deployed on network ${networkId}. Run "truffle migrate" for this network.`
          );
          return;
        }

        const contractInstance = new instance.eth.Contract(
          contractArtifact.abi,
          deployedNetwork.address
        );

        setWeb3Instance(instance);
        setContract(contractInstance);
      } catch (e) {
        setError(
          `Cannot connect to ${rpcUrl}. Make sure Ganache is running.\n${e.message}`
        );
      } finally {
        setLoading(false);
      }
    }

    init();
  }, [contractArtifact, rpcUrl]);

  return { web3Instance, contract, error, loading };
}