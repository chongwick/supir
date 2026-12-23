    obj = Object.new
    obj.instance_variable_set(:@a, 1)
    obj.freeze

    duped_obj = obj.dup

    assert_predicate(obj, :frozen?)
    assert_equal(obj.instance_variable_get(:@a), 1)

    refute_predicate(duped_obj, :frozen?)
    assert_equal(duped_obj.instance_variable_get(:@a), 1)
