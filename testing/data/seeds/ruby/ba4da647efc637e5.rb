    ints = ->(n) { Array.new(n) { |i| i } }
    compare = ->(new_a, new_b) do
      a = ints[200]
      b = ints[200]
      o = Object.new
      o.define_singleton_method(:eql?) do |_|
        a.replace(new_a)
        b.replace(new_b) if new_b
        true
      end
      a[100] = o
      b[100] = Object.new
      a.eql?(b)
    end

    # shorter than the index being compared
    assert_equal(true, compare[ints[50], ints[50]])
    # shorter, and equal or different after the index being compared
    assert_equal(true, compare[ints[150], ints[150]])
    assert_equal(false, compare[ints[150], ints[150].tap { |e| e[125] = -1 }])
    # longer, and equal or different beyond the original length
    assert_equal(true, compare[ints[400], ints[400]])
    assert_equal(false, compare[ints[400], ints[400].tap { |e| e[300] = -1 }])
    # only one of them replaced
    assert_equal(false, compare[ints[150], nil])
    assert_equal(false, compare[ints[400], nil])
