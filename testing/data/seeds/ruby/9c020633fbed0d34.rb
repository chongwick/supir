    hash = GC.config(no_such_key: true)
    assert_equal(GC.config, hash)
