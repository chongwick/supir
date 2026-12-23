    original = Class.new
    original.instance_variable_set(:@a, 1)
    original.freeze

    copy = original.dup
    assert_not_predicate(copy, :frozen?)
    copy.instance_variable_set(:@b, 2)
    assert_equal([1, 2], [copy.instance_variable_get(:@a), copy.instance_variable_get(:@b)])

    copy = original.clone(freeze: false)
    assert_not_predicate(copy, :frozen?)
    copy.instance_variable_set(:@b, 2)
    assert_equal([1, 2], [copy.instance_variable_get(:@a), copy.instance_variable_get(:@b)])
