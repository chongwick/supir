    nul = "\0".encode("UTF-32BE")
    str = String.new("", encoding: "UTF-32BE")
    assert_nil(str.rindex("a".encode("EUC-JP")))
    assert_not_predicate(str, :ascii_only?)
    str << 0
    assert_equal(1, {nul => 1}[str])
