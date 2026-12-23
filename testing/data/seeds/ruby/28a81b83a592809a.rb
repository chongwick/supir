    self_arg = [+"mutable"].freeze
    e1 = assert_raise(Ractor::IsolationError) do
      Ractor.shareable_proc(self: self_arg) {}
    end
    refute_match(/\n  from /, e1.message)
    assert_match(/from Array element at index 0/, e1.detailed_message)

    captured = [+"mutable"].freeze
    e2 = assert_raise(Ractor::IsolationError) do
      Ractor.shareable_proc { captured }
    end
    refute_match(/\n  from /, e2.message)
    assert_match(/from Array element at index 0\n  from variable 'captured' captured by \x23<Proc:/, e2.detailed_message)
