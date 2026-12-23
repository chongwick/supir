    ary = [1, 2, 3, 4, 5]
    assert_equal(2, ary.find {|x| x % 2 == 0 })
    assert_equal(nil, ary.find {|x| false })
    assert_equal(:foo, ary.find(proc { :foo }) {|x| false })
    assert_raise(ArgumentError) { ary.find(1, 2) }
