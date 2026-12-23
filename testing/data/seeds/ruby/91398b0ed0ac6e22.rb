    a = (1..10_000).to_a
    obj = Object.new
    obj.define_singleton_method(:to_ary) do
      a.clear
      [1, 2, 3]
    end
    a << obj
    assert_nothing_raised { a.flatten }
    assert_equal([], a)
