const PaymentContract = artifacts.require("PaymentContract");

module.exports = async function (deployer, network, accounts) {
  await deployer.deploy(PaymentContract, accounts[1]);
};