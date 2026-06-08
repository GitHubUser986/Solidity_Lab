// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

import "./FormeContract.sol";

contract RectangleContract is FormeContract {

  uint public lo;
  uint public la;

  constructor(uint x, uint y, uint longueur, uint largeur) FormeContract(x,y) {

    lo = longueur;
    la = largeur;
  }

  function surface() public override view returns (uint) {
    return lo * la;
  }

  function afficheInfos() public override pure returns (string memory) {
    return "Je suis un rectangle";
  }

  function afficheLoLa() public view returns (uint, uint) {
    return (lo, la);
  }
}
