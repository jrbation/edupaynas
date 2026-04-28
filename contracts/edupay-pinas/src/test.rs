#[cfg(test)]
mod tests {
    use soroban_sdk::{
        testutils::{Address as _, AuthorizedFunction, AuthorizedInvocation},
        Address, BytesN, Env, IntoVal, Symbol,
    };
    use crate::{EduPayPinas, StorageKey};

    fn create_hash(e: &Env, s: &str) -> BytesN<32> {
        BytesN::from_slice(e, s.as_bytes())
    }

    fn setup(e: &Env) -> (BytesN<32>, Address, Address, Address) {
        let id = create_hash(e, "license_123");
        let owner = Address::generate(e);
        let school = Address::generate(e);
        let verifier = Address::generate(e);
        (id, owner, school, verifier)
    }

    #[test]
    fn test_happy_path_register_and_reward() {
        let e = Env::default();
        let contract = e.register_contract(None, EduPayPinas);
        let (id, owner, school, _) = setup(&e);

        contract.invoke_register_credential(id.clone(), owner.clone(), school.clone());
        contract.invoke_verify_credential(id.clone(), owner.clone());
        contract.invoke_reward_student(id.clone(), owner.clone(), 100);

        // verification recorded
        assert!(contract.is_verified(id.clone()));
        // event expectations would be asserted via testutils in a fuller test harness
    }

    #[test]
    #[should_panic(expected = "duplicate credential")]
    fn test_duplicate_registration_rejected() {
        let e = Env::default();
        let contract = e.register_contract(None, EduPayPinas);
        let (id, owner, school, _) = setup(&e);

        contract.invoke_register_credential(id.clone(), owner.clone(), school.clone());
        contract.invoke_register_credential(id.clone(), owner.clone(), school.clone()); // should panic
    }

    #[test]
    fn test_state_storage_correct_after_registration() {
        let e = Env::default();
        let contract = e.register_contract(None, EduPayPinas);
        let (id, owner, school, _) = setup(&e);

        contract.invoke_register_credential(id.clone(), owner.clone(), school.clone());

        assert_eq!(contract.owner_of(id.clone()), owner);
        let verified_map: soroban_sdk::Map<BytesN<32>, bool> = e
            .storage()
            .instance()
            .get(&StorageKey::Verified)
            .unwrap();
        assert_eq!(verified_map.get(id).unwrap_or(false), false);
    }
}