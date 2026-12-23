    %w[UTF-16LE UTF-16BE UTF-32LE UTF-32BE].each do |enc|
      assert_raise(RegexpError) { Regexp.new("\\x{D801}".encode(enc)) }
      assert_raise(RegexpError) { Regexp.new("a\\x{D801}".encode(enc)) }
      assert_raise(RegexpError) { Regexp.new("a\\x{110000}".encode(enc)) }
      assert_raise(RegexpError) { Regexp.new("[\\x{D801}]".encode(enc)) }
      assert_raise(RegexpError) { Regexp.new("\\x{110000}".encode(enc)) }
      s = "\u{1F600}".encode(enc)
      assert_match(Regexp.new("\\x{1F600}".encode(enc)), s)
      assert_match(Regexp.new("[\\x{1F600}]".encode(enc)), s)
    end
