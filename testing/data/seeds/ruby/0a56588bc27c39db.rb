    assert_equal '(?-mix:\x00)', Regexp.new("\0").to_s
    assert_equal "(?x-mi:a#comment\n)", /a#comment/x.to_s
    assert_equal "(?x-mi:a#comment\n)", /a#comment#{"\n"}/x.to_s
    assert_equal 'a', Regexp.new(/a#/x.to_s).match('a')[0]
    assert_equal '(?-mix:a#comment)', /(?-x:a#comment)/x.to_s

    str = "abcd\u3042"
    [:UTF_16BE, :UTF_16LE, :UTF_32BE, :UTF_32LE].each do |es|
      enc = Encoding.const_get(es)
      rs = Regexp.new(str.encode(enc)).to_s
      assert_equal("(?-mix:abcd\u3042)".encode(enc), rs)
      assert_equal(enc, rs.encoding)
    end
