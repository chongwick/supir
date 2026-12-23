    %w[UTF-16LE UTF-16BE UTF-32LE UTF-32BE].each do |enc|
      s = ("a" * 1000).encode(enc)
      assert_equal(s, String.new(capacity: s.bytesize, encoding: "UTF-8") << s)
      a = "".force_encoding("US-ASCII")
      assert_equal(s, eval(%{# coding: us-ascii\n"\#{a}\#{s}"}))
    end
