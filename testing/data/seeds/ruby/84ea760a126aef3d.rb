    h = nil
    assert_raise(NoMethodError) {
      h[:foo] = nil
    }
