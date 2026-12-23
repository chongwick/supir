    obj = Object.new.freeze
    assert_predicate(RubyVM::Shape.of(obj), :shape_frozen?)

    # dup'd objects shouldn't be frozen
    obj2 = obj.dup
    refute_predicate(obj2, :frozen?)
    refute_predicate(RubyVM::Shape.of(obj2), :shape_frozen?)
