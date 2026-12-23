    assert_raise(ArgumentError, /unknown pack directive ',' in ','/) {
      [].pack(",")
    }
    assert_raise(ArgumentError, /\A[ -~]+\Z/) {
      [].pack("\x7f")
    }
    assert_raise(ArgumentError, /\A(.* in '\u{3042}'\n)+\z/) {
      [].pack("\u{3042}")
    }

    assert_raise(ArgumentError, /\A.* in '.*U'\Z/) {
      assert_equal "\000", [0].pack("\0U")
    }
    assert_raise(ArgumentError, /\A.* in '.*U'\Z/) {
      "\000".unpack("\0U")
    }
