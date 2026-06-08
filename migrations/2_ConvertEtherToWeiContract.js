const ConvertEtherToWeiContract = artifacts.require("ConvertEtherToWeiContract");

module.exports = function(deployer) {
    deployer.deploy(ConvertEtherToWeiContract);
}