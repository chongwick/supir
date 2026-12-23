      empty_hash = {}
      empty_hash.should_not.any?

      hash_with_members = { 'key' => 'value' }
      hash_with_members.should.any?
