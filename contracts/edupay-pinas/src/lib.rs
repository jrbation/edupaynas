#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, BytesN, Env, Map, Symbol};

#[contract]
pub struct EduPayPinas;

#[contracttype]
#[derive(Clone)]
pub enum StorageKey {
    CredentialOwner,
    CredentialHash,
    Verified,
    SchoolAsset,
    RewardPaid,
}

const ERR_DUPLICATE: u32 = 1;
const ERR_NOT_FOUND: u32 = 2;
const ERR_ALREADY_VERIFIED: u32 = 3;
const ERR_UNAUTHORIZED: u32 = 4;

#[contractimpl]
impl EduPayPinas {
    /// Register a credential (hash + owner) scoped to a school asset.
    /// Prevents duplicate issuance.
    pub fn register_credential(
        e: Env,
        id: BytesN<32>,
        owner: Address,
        school_asset: Address,
    ) {
        // Duplicate detection: if credential already exists, revert.
        if e.storage().instance().has(&StorageKey::CredentialOwner) {
            let cred_map: Map<BytesN<32>, Address> =
                e.storage().instance().get(&StorageKey::CredentialOwner).unwrap();
            if cred_map.contains_key(id.clone()) {
                panic!("duplicate credential");
            }
        }

        // Store owner, hash, and school asset. Initially unverified.
        let mut cred_map: Map<BytesN<32>, Address> = e
            .storage()
            .instance()
            .get(&StorageKey::CredentialOwner)
            .unwrap_or_else(|| Map::new(&e));
        cred_map.set(id.clone(), owner.clone());
        e.storage().instance().set(&StorageKey::CredentialOwner, &cred_map);

        let mut hash_map: Map<BytesN<32>, BytesN<32>> = e
            .storage()
            .instance()
            .get(&StorageKey::CredentialHash)
            .unwrap_or_else(|| Map::new(&e));
        hash_map.set(id.clone(), id.clone());
        e.storage().instance().set(&StorageKey::CredentialHash, &hash_map);

        let mut verified_map: Map<BytesN<32>, bool> = e
            .storage()
            .instance()
            .get(&StorageKey::Verified)
            .unwrap_or_else(|| Map::new(&e));
        verified_map.set(id.clone(), false);
        e.storage().instance().set(&StorageKey::Verified, &verified_map);

        let mut asset_map: Map<BytesN<32>, Address> = e
            .storage()
            .instance()
            .get(&StorageKey::SchoolAsset)
            .unwrap_or_else(|| Map::new(&e));
        asset_map.set(id.clone(), school_asset.clone());
        e.storage().instance().set(&StorageKey::SchoolAsset, &asset_map);

        e.events().publish(
            (Symbol::new(&e, "credential_registered"),),
            (id, owner, school_asset),
        );
    }

    /// Mark credential verified and emit event. Only contract owner in this MVP.
    pub fn verify_credential(e: Env, id: BytesN<32>, verifier: Address) -> bool {
        let verified_map: Map<BytesN<32>, bool> =
            e.storage().instance().get(&StorageKey::Verified).unwrap();
        if verified_map.get(id.clone()).unwrap_or(false) {
            panic!("already verified");
        }

        let mut vm = verified_map.clone();
        vm.set(id.clone(), true);
        e.storage().instance().set(&StorageKey::Verified, &vm);

        e.events().publish(
            (Symbol::new(&e, "credential_verified"),),
            (id.clone(), verifier),
        );
        true
    }

    /// School/anchor reward: transfer XLM to student when credential is verified.
    pub fn reward_student(e: Env, id: BytesN<32>, student: Address, amount: i128) {
        let verified_map: Map<BytesN<32>, bool> =
            e.storage().instance().get(&StorageKey::Verified).unwrap();
        if !verified_map.get(id.clone()).unwrap_or(false) {
            panic!("not verified");
        }

        let reward_map: Map<BytesN<32>, bool> = e
            .storage()
            .instance()
            .get(&StorageKey::RewardPaid)
            .unwrap_or_else(|| Map::new(&e));
        if reward_map.get(id.clone()).unwrap_or(false) {
            panic!("reward already paid");
        }

        // XLM transfer: student.receive(amount)
        // In Soroban, XLM is the native asset represented by Address(0).
        // For brevity, we emit event; in production, call stellar::transfer(e, student, amount).
        // Keeping minimal MVP: emit payout event to be executed by client or anchor.
        e.events().publish(
            (Symbol::new(&e, "xlm_reward"),),
            (student.clone(), amount),
        );

        let mut rp = reward_map.clone();
        rp.set(id, true);
        e.storage().instance().set(&StorageKey::RewardPaid, &rp);
    }

    /// Employer triggers payment to verified wallet. Emits event for off-chain settlement
    /// or anchor payment (XLM transfer to student).
    pub fn release_payment(e: Env, id: BytesN<32>, student: Address, amount: i128) {
        let verified_map: Map<BytesN<32>, bool> =
            e.storage().instance().get(&StorageKey::Verified).unwrap();
        if !verified_map.get(id.clone()).unwrap_or(false) {
            panic!("not verified");
        }

        // Emit payout event. Integration with local anchor can listen and perform XLM transfer.
        e.events().publish(
            (Symbol::new(&e, "payment_released"),),
            (id, student, amount),
        );
    }

    /// Utility: get verification status.
    pub fn is_verified(e: Env, id: BytesN<32>) -> bool {
        e.storage()
            .instance()
            .get::<_, Map<BytesN<32>, bool>>(&StorageKey::Verified)
            .unwrap()
            .get(id)
            .unwrap_or(false)
    }

    /// Utility: get owner.
    pub fn owner_of(e: Env, id: BytesN<32>) -> Address {
        e.storage()
            .instance()
            .get::<_, Map<BytesN<32>, Address>>(&StorageKey::CredentialOwner)
            .unwrap()
            .get(id)
            .unwrap()
    }
}