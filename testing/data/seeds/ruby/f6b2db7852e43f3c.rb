    klass = Data.define(:foo, :bar)
    assert_equal([1, 2], klass.new(1, 2).to_h.values)

    # initialize redefined after instances were already created
    klass.class_eval { def initialize(foo:, bar:) = super(foo: bar, bar: foo) }
    assert_equal([2, 1], klass.new(1, 2).to_h.values)

    prepended = Data.define(:foo, :bar)
    prepended.prepend(Module.new { def initialize(foo:, bar:) = super(foo: foo * 10, bar:) })
    assert_equal([10, 2], prepended.new(1, 2).to_h.values)
