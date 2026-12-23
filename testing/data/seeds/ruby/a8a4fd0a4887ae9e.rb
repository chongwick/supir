    assert_equal(//, //.dup)
    assert_raise(FrozenError) { //.dup.instance_eval { initialize_copy(/a/) } }
