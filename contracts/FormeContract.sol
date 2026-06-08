// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

abstract contract FormeContract {

  uint public x;
  uint public y;

  constructor(uint a, uint b) {
    x = a;
    y = b;
  }

  function deplacerForme(uint dx, uint dy) public {
    x += dx;
    y += dy;
  }

  function afficheXY() public view returns (uint, uint) {
    return (x, y);
  }

  function afficheInfos() public virtual view returns (string memory);

  function surface() public virtual view returns (uint);
}
