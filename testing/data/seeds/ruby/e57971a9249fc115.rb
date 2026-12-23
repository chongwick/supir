    obj = Object.new
    exc = FrozenError.new("bar", receiver: obj)
    assert_equal("bar", exc.message)
    assert_same(obj, exc.receiver)
