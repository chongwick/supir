    m = Module.new.freeze
    assert_predicate m.clone, :frozen?
    assert_not_predicate m.clone(freeze: false), :frozen?
