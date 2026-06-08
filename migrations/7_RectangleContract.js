const RectangleContract = artifacts.require("RectangleContract");

module.exports = function(deployer) {
    deployer.deploy(RectangleContract, 0, 0, 2, 3);
}