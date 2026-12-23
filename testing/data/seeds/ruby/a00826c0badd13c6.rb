    a = []
    y = Enumerator::Yielder.new {|x| a << x }
    assert_equal(y, y << 1 << 2 << 3)
    assert_equal([1, 2, 3], a)

    a = []
    y = Enumerator::Yielder.new {|x| a << x }
    assert_equal([1], y.yield(1))
    assert_equal([1, 2], y.yield(2))
    assert_equal([1, 2, 3], y.yield(3))
    assert_equal([1, 2, 3, 4], y.yield(4, 5))

    a = []
    y = Enumerator::Yielder.new {|*x| a.concat(x) }
    assert_equal([1], y.yield(1))
    assert_equal([1, 2, 3], y.yield(2, 3))

    assert_raise(LocalJumpError) { Enumerator::Yielder.new }

    # to_proc (explicit)
    a = []
    y = Enumerator::Yielder.new {|x| a << x }
    b = y.to_proc
    assert_kind_of(Proc, b)
    assert_equal([1], b.call(1))
    assert_equal([1], a)

    # to_proc (implicit)
    e = Enumerator.new { |y|
      assert_kind_of(Enumerator::Yielder, y)
      [1, 2, 3].each(&y)
    }
    assert_equal([1, 2, 3], e.to_a)
