    dump = "\x04\bo:\x11RuntimeError\b:\tmesgI\"\berr\x06:\x06ET:\abt[\x00:\ncause@\x05"
    assert_raise_with_message(ArgumentError, /circular cause/, ->{dump.inspect}) do
      e = Marshal.load(dump)
      assert_same(e, e.cause)
    end
