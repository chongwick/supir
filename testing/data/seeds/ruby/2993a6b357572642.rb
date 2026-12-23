    bug6625 = '[ruby-core:45775]'
    dump = "\x04\x08o:\x0cComplex\x07:\x0a@reali\x06:\x0b@imagei\x07"
    assert_nothing_raised(bug6625) do
      assert_equal(Complex(1, 2), Marshal.load(dump), bug6625)
    end
