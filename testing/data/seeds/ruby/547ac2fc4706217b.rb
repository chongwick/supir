    e = [1].each
    res = e.each {}
    e.next
    exc0 = assert_raise(StopIteration) { e.peek }
    assert_include(exc0.backtrace.first, "test_enumerator.rb:#{__LINE__-1}:")
    assert_nil(exc0.cause)
    assert_equal(res, exc0.result)

    exc1 = assert_raise(StopIteration) { e.next }
    assert_include(exc1.backtrace.first, "test_enumerator.rb:#{__LINE__-1}:")
    assert_same(exc0, exc1.cause)
    assert_equal(res, exc1.result)

    exc2 = assert_raise(StopIteration) { e.next }
    assert_include(exc2.backtrace.first, "test_enumerator.rb:#{__LINE__-1}:")
    assert_same(exc0, exc2.cause)
    assert_equal(res, exc2.result)
