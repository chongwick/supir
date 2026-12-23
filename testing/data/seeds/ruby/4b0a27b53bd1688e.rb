    %w[EUC-JP Shift_JIS Windows-31J CP51932 eucJP-ms].each do |enc|
      s = "a\x80".force_encoding(enc)
      assert_equal("a", s.chop, enc)
      assert_equal(1, s.byterindex("", 1), enc)
    end
