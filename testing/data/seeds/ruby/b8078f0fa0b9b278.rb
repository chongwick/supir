    a = (1..100_000).to_a
    obj = Object.new
    obj.define_singleton_method(:to_ary) do
      a.clear
      [1, 2, 3]
    end
    assert_nothing_raised { a.zip(obj) }
    assert_equal([], a)
