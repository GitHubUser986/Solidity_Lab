// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract PariteContract {

  function estPair(uint nombre) public pure returns (bool) {
    return nombre % 2 == 0;
  }

  function estImpair(uint nombre) public pure returns (bool) {
    return nombre % 2 != 0;
  }

  // constructor() public {
  // }
}
