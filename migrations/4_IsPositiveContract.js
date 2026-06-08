const IsPositiveContract = artifacts.require("IsPositiveContract");

module.exports = function(deployer) {
    deployer.deploy(IsPositiveContract);
}