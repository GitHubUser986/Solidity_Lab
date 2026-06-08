const TabAdditionContract = artifacts.require("TabAdditionContract");

module.exports = function(deployer) {
    deployer.deploy(TabAdditionContract);
}