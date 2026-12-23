    obj = Object.new
    obj2 = obj.clone(freeze: true)
    assert_predicate(obj2, :frozen?)
    refute_equal(RubyVM::Shape.of(obj), RubyVM::Shape.of(obj2))
    assert_predicate(RubyVM::Shape.of(obj2), :shape_frozen?)
