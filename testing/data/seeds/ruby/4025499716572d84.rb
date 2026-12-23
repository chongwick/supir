    %w[Emacs-Mule stateless-ISO-2022-JP].each do |name|
      enc = Encoding.find(name)
      [0x01018000, 0x018000, 0x0180a0, 0x8f00b6, 0x9000a0, 0x8141].each do |code|
        assert_raise(RangeError) { "".force_encoding(enc) << code }
        assert_raise(RangeError) { code.chr(enc) }
        assert_raise(ArgumentError) { format(("a" * 100 + "%c").force_encoding(enc), code) }
      end
      # too big for format
      assert_raise(RangeError) { "".force_encoding(enc) << 0x9c00a0a0 }
      assert_raise(RangeError) { 0x9c00a0a0.chr(enc) }
    end
