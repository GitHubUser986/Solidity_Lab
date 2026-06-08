const PariteContract = artifacts.require("PariteContract");

module.exports = function(deployer) {
    deployer.deploy(PariteContract);
}