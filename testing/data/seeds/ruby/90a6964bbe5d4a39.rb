    s = "a\u{10000}b".encode("cesu-8")
    e = "".encode("cesu-8")
    assert_equal([0, 1, 7, 8], (0..8).select {|i| s.byteindex(e, i) rescue nil })
    assert_equal([0, 1, 7, 8], (0..8).select {|i| s.byterindex(e, i) rescue nil })
