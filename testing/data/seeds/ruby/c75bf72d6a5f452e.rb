    n = 0
    r = "\u{3042}\u{3044}\u{3046}".encode("US-ASCII",
          fallback: proc {|x| n += 1; "Y" * (5000 * n)})
    assert_equal(30000, r.bytesize)
