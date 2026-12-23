    assert_syntax_error("foo(bar rescue nil)", /unexpected 'rescue' modifier/)
    assert_valid_syntax("foo (bar rescue nil)")
