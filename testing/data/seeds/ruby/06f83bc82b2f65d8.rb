    obj = Object.new
    obj.instance_variable_set(:@a, 1)
    cloned_obj = obj.clone

    assert_equal(obj.instance_variable_get(:@a), 1)
    assert_equal(cloned_obj.instance_variable_get(:@a), 1)
