    hash = { a: 1, b: 2, c: 3 }

    assert_equal([:a, 1, :b, 2, :c, 3], hash.flat_map { |k, v| [k, v] })
    assert_equal([:a, 1, :b, 2, :c, 3], hash.flat_map { |pair| pair })
    assert_equal([1, 2, 3], hash.flat_map { |(k, v)| v })
    assert_equal([:a, :b, :c], hash.flat_map { |k, *| k })
    buf = []
    assert_equal([:a, 1, :b, 2, :c, 3], hash.flat_map { |k, v| buf.clear; buf << k << v; buf })

    assert_equal([2, 6], hash.filter_map { |k, v| v * 2 if v.odd? })
    assert_equal([[:a, 1], [:c, 3]], hash.filter_map { |pair| pair if pair[1].odd? })

    assert_equal(2, hash.count { |k, v| v.odd? })
    assert_equal(1, hash.count { |(k, v)| k == :b })

    assert_equal([[:a, 1], [:c, 3]], hash.find_all { |k, v| v.odd? })
    assert_equal([[:a, 1], [:c, 3]], hash.find_all { |(k, v)| v.odd? })
    assert_equal([[:a, 1], [:c, 3]], hash.each_entry.select { |k, v| v.odd? })
    assert_equal([[:b, 2]], hash.find_all { |k, *| k == :b })
    result = hash.find_all { |k, v| true }
    assert_not_same(result[0], result[1])

    klass = Class.new do
      include Enumerable
      def each
        yield 1, 2
        yield 3
        yield [4, 5]
      end
    end
    obj = klass.new
    assert_equal([1, 2, 3, nil, 4, 5], obj.flat_map { |a, b| [a, b] })
    assert_equal([[1, 2], 3, [4, 5]], obj.find_all { |a, b| true })
    assert_equal([[1, 2], 3, [4, 5]], obj.filter_map { |*a| a.size == 1 ? a[0] : a })
    assert_equal(3, obj.count { |a, b| true })

    subclass = Class.new(Hash) do
      def each
        super { |k, v| yield k.to_s, v * 10 }
      end
    end
    sub = subclass[a: 1, b: 2]
    assert_equal(["a", 10, "b", 20], sub.flat_map { |k, v| [k, v] })
    assert_equal([["a", 10]], sub.find_all { |k, v| v == 10 })
    assert_equal([20], sub.filter_map { |k, v| v if v > 10 })
    assert_equal(2, sub.count { |k, v| v >= 10 })
