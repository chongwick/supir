    fmt = "C" * 1_000_000
    assert_raise_with_message(RuntimeError, /format string modified/) {
      ("A" * 4000).unpack(fmt) { fmt.clear }
    }
