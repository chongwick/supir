    exc = FrozenError.new("bar")
    assert_equal("bar", exc.message)
    assert_raise_with_message(ArgumentError, "no receiver is available") {
      exc.receiver
    }
