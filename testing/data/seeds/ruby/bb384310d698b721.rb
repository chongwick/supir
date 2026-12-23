    klass = Data.define(:foo, :bar)

    # Regular
    test = klass.new(1, 2)
    assert_equal(1, test.foo)
    assert_equal(2, test.bar)
    assert_equal(test, klass.new(1, 2))
    assert_predicate(test, :frozen?)

    # Keywords
    test_kw = klass.new(foo: 1, bar: 2)
    assert_equal(1, test_kw.foo)
    assert_equal(2, test_kw.bar)
    assert_equal(test_kw, klass.new(foo: 1, bar: 2))
    assert_equal(test_kw, klass.new('foo' => 1, 'bar' => 2))
    assert_equal(test_kw, test)

    # Wrong protocol
    assert_raise(ArgumentError) { klass.new(1) }
    assert_raise(ArgumentError) { klass.new(1, 2, 3) }
    assert_raise(TypeError) do
      klass.new(0 => 1, 1 => 2)
    end
    assert_raise(TypeError) do
      klass.new(foo: 0, bar: 2, 0 => 1)
    end
    assert_raise_with_message(ArgumentError, "missing keyword: :bar") do
      klass.new(foo: 1)
    end
    assert_raise_with_message(ArgumentError, "missing keyword: :bar") do
      klass.new('foo' => 1)
    end
    assert_raise_with_message(ArgumentError, "missing keyword: :bar") do
      klass.new(foo: 1, 'foo' => 1)
    end
    assert_raise_with_message(ArgumentError, "missing keywords: :foo, :bar") do
      klass.new(x: 1, y: 2)
    end
    assert_raise_with_message(ArgumentError, "unknown keyword: :baz") do
      klass.new(foo: 1, bar: 2, baz: 3)
    end
