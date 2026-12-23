    obj = Object.new.freeze
    cloned_obj = obj.clone

    assert_predicate(obj, :frozen?)
    assert_predicate(cloned_obj, :frozen?)
