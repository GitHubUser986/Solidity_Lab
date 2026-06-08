// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract AddTwoNbsContract {

  uint public nb1 = 1;
  uint public nb2 = 2;

  function addition1() public view returns (uint) {
    return nb1 +nb2;
  }

  function addition2(uint a, uint b) public pure returns (uint) {
    return a+b;
  }

  // constructor() public {
  // }
}
