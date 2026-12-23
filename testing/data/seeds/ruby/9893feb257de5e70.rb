    c = Class.new do
      def bar(a: nil, b: nil)
        [a, b]
      end
    end
    obj = c.new

    # Prime the per-class call cache with a valid keyword-only call.
    assert_equal([1, 2], obj.bar(a: 1, b: 2))

    # Different call sites with the same argc/flag but a positional argument
    # must still raise, not reuse the cached keyword-setup fastpath and bind
    # the positional value to the first keyword.
    assert_raise(ArgumentError) { obj.bar(99, a: 0) }
    assert_raise(ArgumentError) { obj.bar(99, b: 0) }

    # The cache must compare argc and keyword count separately, not their sum.
    assert_raise(ArgumentError) { obj.bar(7, 8, a: 1) }
