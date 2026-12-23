    [{universal_newline: true}, {crlf_newline: true}, {xml: :text}].each do |kw|
      broken = "a\xFF\r\n&".force_encoding("UTF-8")
      assert_not_predicate(broken.encode("UTF-8", **kw), :valid_encoding?, kw)
      assert_not_predicate(broken.dup.encode!("UTF-8", **kw), :valid_encoding?, kw)
      assert_not_predicate(broken.b.encode("UTF-8", "UTF-8", **kw), :valid_encoding?, kw)

      valid = "a\u3042\r\n&"
      assert_predicate(valid, :valid_encoding?)
      str = valid.encode("UTF-8", **kw)
      assert_predicate(str, :valid_encoding?, kw)
      assert_not_predicate(str, :ascii_only?, kw)
      str = valid.b.encode("UTF-8", "UTF-8", **kw)
      assert_predicate(str, :valid_encoding?, kw)
      assert_not_predicate(str, :ascii_only?, kw)

      assert_predicate("a\r\n&".encode("UTF-8", **kw), :ascii_only?, kw)
    end
