    s = "\x9F".b.force_encoding("UTF8-MAC")
    assert_equal("\u3042".encode("EUC-JP"), s.encode("EUC-JP", invalid: :replace, replace: "\u3042"))
    s = "ab\x9Fcd".b.force_encoding("UTF8-MAC")
    assert_equal("ab\u3013cd".encode("Shift_JIS"), s.encode("Shift_JIS", invalid: :replace, replace: "\u3013"))
