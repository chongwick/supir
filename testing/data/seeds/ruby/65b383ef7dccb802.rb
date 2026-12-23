    e = 3.times.freeze
    assert_raise(FrozenError) { e.next }
    assert_raise(FrozenError) { e.next_values }
    assert_raise(FrozenError) { e.peek }
    assert_raise(FrozenError) { e.peek_values }
    assert_raise(FrozenError) { e.feed 1 }
    assert_raise(FrozenError) { e.rewind }
