// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./QSICore.sol";

/// @title QSIRegistry
/// @notice Maps wallets to their personal QSICore identity contracts.
/// @dev Wave 3 upgrade: supports on-chain registration + events for the dApp.
contract QSIRegistry {
    /// @notice Admin for potential future upgrades
    address public admin;

    /// @notice Wallet address => QSICore identity contract
    mapping(address => address) public identities;

    /// @notice Emitted whenever a new identity is created for a user
    event IdentityRegistered(address indexed user, address identity);

    constructor() {
        admin = msg.sender;
    }

    /// @notice Deploy a fresh QSICore identity contract for the caller.
    /// @dev Reverts if the caller already has an identity.
    /// @return identity The address of the newly deployed QSICore instance.
    function registerIdentity() external returns (address identity) {
        if (identities[msg.sender] != address(0)) {
            revert("QSI: identity already exists");
        }

        // Deploy a new identity contract dedicated to this user
        QSICore core = new QSICore(msg.sender);
        identity = address(core);

        identities[msg.sender] = identity;

        emit IdentityRegistered(msg.sender, identity);
    }
}
