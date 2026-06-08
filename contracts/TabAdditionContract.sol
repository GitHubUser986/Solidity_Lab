// SPDX-License-Identifier: MIT
pragma solidity >=0.4.22 <0.9.0;

contract TabAdditionContract {

  uint[] public nombres;

  constructor() {
    nombres.push(0);

  }

  function ajouterNombre(uint nombre) public{
    nombres.push(nombre);
  }

  function getElement(uint index) public view returns (uint) {
    require(index < nombres.length, "Index n'existe pas dans le tableau");
    return nombres[index]; 
  }

  function afficherTableau() public view returns (uint[] memory) {
    return nombres;
  }

  function calculerSomme() public view returns (uint) {
    uint somme = 0;

    for(uint i = 0; i < nombres.length; i++) {
      somme += nombres[i];
    }
    return somme;
  }
}
