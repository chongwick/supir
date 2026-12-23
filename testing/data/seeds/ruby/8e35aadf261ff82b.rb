    [[Encoding::EUC_JP, "\xA4\xA2"], [Encoding::UTF_16LE, "\xFF\xFE"]].each do |enc, bytes|
      s = bytes.b.force_encoding(Encoding::UTF_8)
      s.encode(enc, enc, invalid: :replace)
      assert_not_predicate(s, :valid_encoding?, "scrubbing as #{enc} must not cache a coderange on a UTF-8 string")
    end
