const AddTwoNbsContract = artifacts.require("AddTwoNbsContract");

module.exports = function(deployer) {
    deployer.deploy(AddTwoNbsContract);
}