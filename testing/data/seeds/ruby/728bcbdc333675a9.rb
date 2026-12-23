    %w[UTF-16LE UTF-16BE UTF-32LE UTF-32BE].each do |enc|
      caret = "^".encode(enc)
      assert_equal(1, "a^b".encode(enc).count(caret), enc)
      assert_equal("ab".encode(enc), "a^b".encode(enc).delete(caret), enc)
      assert_equal("aab".encode(enc), "aab".encode(enc).squeeze(caret), enc)
      assert_equal("a^b".encode(enc), "a^^b".encode(enc).squeeze(caret), enc)
      assert_equal(2, "a^b".encode(enc).count("^a".encode(enc)), enc)
    end
