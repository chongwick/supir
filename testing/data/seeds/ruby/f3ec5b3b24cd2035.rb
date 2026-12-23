    s = "C" * 4000
    assert_raise_with_message(RuntimeError, /string modified/) {
      s.unpack("L*") { s.clear }
    }
    s = "ABCD"
    assert_raise_with_message(RuntimeError, /string modified/) {
      s.unpack("C*") { s << "E" * 100 }
    }
