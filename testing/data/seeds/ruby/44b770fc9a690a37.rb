    [Encoding::UTF_16LE, Encoding::UTF_16BE].each do |enc|
      src = "(?mi:ab)".force_encoding(enc)
      assert_equal("(?-mix:".encode(enc) + src + ")".encode(enc), Regexp.new(src).to_s)
    end
