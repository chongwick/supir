    frozen_root_shape = RubyVM::Shape.of([].freeze)
    assert_predicate(frozen_root_shape, :frozen?)
    assert_equal(RubyVM::Shape.root_shape.id, frozen_root_shape.offset)
