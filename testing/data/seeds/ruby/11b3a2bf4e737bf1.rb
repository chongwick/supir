    empty = "".encode("UTF-16LE")
    h = {"ab" => 1}
    [
      "ab" + empty,
      empty + "ab",
      empty.ljust(2, "ab"),
      empty.rjust(2, "ab"),
    ].each do |str|
      assert_predicate(str, :ascii_only?)
      assert_equal("ab".hash, str.hash)
      assert_equal(1, h[str])
    end
