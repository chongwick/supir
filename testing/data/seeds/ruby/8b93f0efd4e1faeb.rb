    obj = Object.new
    obj.instance_variable_set(:@a, 1)
    obj.freeze

    cloned_obj = obj.clone

    assert_predicate(obj, :frozen?)
    assert_equal(obj.instance_variable_get(:@a), 1)

    assert_predicate(cloned_obj, :frozen?)
    assert_equal(cloned_obj.instance_variable_get(:@a), 1)
