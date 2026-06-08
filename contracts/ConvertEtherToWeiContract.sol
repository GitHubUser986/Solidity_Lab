// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract ConvertEtherToWeiContract {

  function etherToWei(uint montantEther) public pure returns (uint) {
    return montantEther * 1 ether;
  }

  function weiToEther(uint montantWei) public pure returns (uint) {
    return montantWei / 1 ether;
  }

  // constructor() public {
  // }
}
