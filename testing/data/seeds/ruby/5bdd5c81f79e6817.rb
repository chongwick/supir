    b = lambda {|x, y, z| (x||0) + (y||0) + (z||0) }.curry[1, 2]
    set_trace_func(proc {})
    assert_raise(ArgumentError) {b[3, 4]}
