    α = 1 or flunk
    b = binding
    b.eval("".encode("us-ascii"))
    assert_equal(%i[α b], b.local_variables)
