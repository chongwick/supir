    re = Regexp.new('(?<letter>.)a', Regexp::IGNORECASE)
    strings = [Encoding::UTF_8, Encoding::EUC_JP, Encoding::Windows_31J].map do |enc|
      "\u3042A".encode(enc)
    end
    strings.each do |str|
      assert_equal str[0], re.match(str)[:letter]
    end

    GC.start
    strings.reverse_each do |str|
      assert_equal str[0], re.match(str)[:letter]
    end
    assert_equal Encoding::US_ASCII, re.encoding
    assert_equal "b", re.match("bA")[:letter]
