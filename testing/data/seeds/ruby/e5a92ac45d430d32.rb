    config = GC.config
    assert_not_empty(config)
    assert_true(config[:rgengc_allow_full_mark])
