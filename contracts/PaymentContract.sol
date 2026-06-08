// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract PaymentContract {

  address payable public recipient;

  constructor(address payable addr) {
    recipient = addr;
  }

  function receivePayment() public payable {
    require(msg.value > 0, "Erreur : le montant envoye doit etre superieur a zero");
  }

  function withdraw() public {
    require(msg.sender == recipient, "Erreur : Seul le destinataire peut retirer les fonds");
    payable(recipient).transfer(address(this).balance);
  }

  function getBalance(address addr) public view returns (uint) {
    return address(addr).balance;
  }

  
}
