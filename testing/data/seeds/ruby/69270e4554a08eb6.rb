    exc = FrozenError.new
    assert_equal("FrozenError", exc.message)
    assert_raise_with_message(ArgumentError, "no receiver is available") {
      exc.receiver
    }
