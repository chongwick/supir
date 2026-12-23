    %w[UTF-16LE UTF-16BE UTF-32LE UTF-32BE].each do |enc|
      re = Regexp.new("(?=ab)[a&&b]{5}".encode(enc), Regexp::IGNORECASE)
      assert_no_match(re, "xab".encode(enc))
      re = Regexp.new("(?=abc)(?:[a&&b]{5}|a)".encode(enc), Regexp::IGNORECASE)
      assert_equal(2, re =~ "xxABC".encode(enc))
      assert_no_match(re, "xxABD".encode(enc))
    end
