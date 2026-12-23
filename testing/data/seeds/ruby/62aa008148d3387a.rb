    o = Object.new
    def o.each(ary)
      ary << 1
      yield
    end
    ary = []
    e = o.to_enum { 1 }
    assert_equal(1, e.size)
    e_arg = e.each(ary)
    assert_equal(nil, e_arg.size)
    e_arg.next
    assert_equal([1], ary)
