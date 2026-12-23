    c = Class.new do
      def bar(a: nil, b: nil, cc: nil)
        [a, b, cc]
      end
    end
    obj = c.new

    # Call sites sharing argc/flag/keyword-count must still bind each keyword
    # by name (the cached fastpath reads the keyword names from the live call).
    assert_equal([1, nil, nil], obj.bar(a: 1))
    assert_equal([nil, 2, nil], obj.bar(b: 2))
    assert_equal([nil, nil, 3], obj.bar(cc: 3))
    assert_equal([1, 2, nil], obj.bar(a: 1, b: 2))
    assert_equal([8, 9, nil], obj.bar(b: 9, a: 8))
    assert_raise(ArgumentError) { obj.bar(z: 1) }
