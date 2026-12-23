    obj = Object.new.freeze
    duped_obj = obj.dup

    assert_predicate(obj, :frozen?)
    refute_predicate(duped_obj, :frozen?)
