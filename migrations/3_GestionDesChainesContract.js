const GestionDesChainesContract = artifacts.require("GestionDesChainesContract");

module.exports = function(deployer) {
    deployer.deploy(GestionDesChainesContract);
}