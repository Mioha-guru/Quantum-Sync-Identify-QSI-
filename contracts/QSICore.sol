// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title QSICore
/// @notice Minimal per-user identity contract for Quantum-Sync Identity (Wave 3)
/// @dev One instance of this contract is deployed per user from QSIRegistry.
contract QSICore {
    /// @notice EOA that owns this identity
    address public owner;

    /// @notice Emitted when the owner is set (constructor-time only for now)
    event OwnerSet(address indexed owner);

    /// @param _owner The externally owned account that this identity belongs to
    constructor(address _owner) {
        owner = _owner;
        emit OwnerSet(_owner);
    }

    /// @notice Simple check that this contract is alive and wired
    function isActive() external pure returns (bool) {
        return true;
    }
}
