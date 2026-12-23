    a = []
    [-2, -1, 0, 1, 2].each do |i|
      0.upto(65).map do |exp|
        a << 2**exp + i
      end
    end
    assert_equal a, Marshal.load(Marshal.dump(a))

    a = [2**32, []]*2
    assert_equal a, Marshal.load(Marshal.dump(a))

    a = [2**32, 2**32, []]*2
    assert_equal a, Marshal.load(Marshal.dump(a))
