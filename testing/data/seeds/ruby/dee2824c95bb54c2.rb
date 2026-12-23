    %w[UTF-16LE UTF-16BE UTF-32LE UTF-32BE].each do |enc|
      str = "a".encode(enc)
      assert_equal("  a".encode(enc), str.rjust(3), enc)
      assert_equal("a  ".encode(enc), str.ljust(3), enc)
      assert_equal(" a  ".encode(enc), str.center(4), enc)
    end
