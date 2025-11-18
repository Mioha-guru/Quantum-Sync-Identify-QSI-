// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title QSIRegistry
 * @dev Wave 1 scaffold - manages creation and tracking of QSI identities.
 */
contract QSIRegistry {

    // Maps user address to identity contract address
    mapping(address => address) public identityOf;

    // Registry owner (to be expanded later)
    address public admin;

    constructor() {
        admin = msg.sender;
    }

}
