    ary = [1, 2, 3, 4, 5]
    assert_equal(4, ary.rfind {|x| x % 2 == 0 })
    assert_equal(1, ary.rfind {|x| x < 2 })
    assert_equal(5, ary.rfind {|x| x > 4 })
    assert_equal(nil, ary.rfind {|x| false })
    assert_equal(:foo, ary.rfind(proc { :foo }) {|x| false })
    assert_equal(nil, ary.rfind {|x| ary.clear; false })
    assert_raise(ArgumentError) { ary.rfind(1, 2) }
