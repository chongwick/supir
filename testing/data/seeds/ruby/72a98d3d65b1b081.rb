    a = Array.new(20) { _1 }
    s = nil
    a.fill { |i| s ||= a[0, 20]; -1 }
    assert_equal([-1] * 20, a)
    assert_equal((0...20).to_a, s, "slice taken inside the block must not alias the filled array")
