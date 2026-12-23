    h = {"ab" => 1, "ba" => 1, "bab" => 1}
    ["a".ljust(2, "b\u00e9"), "a".rjust(2, "b\u00e9"), "a".center(3, "b\u00e9")].each do |str|
      assert_predicate(str, :ascii_only?)
      assert_equal(1, h[str])
    end
    assert_not_predicate("a".ljust(3, "b\u00e9"), :ascii_only?)
