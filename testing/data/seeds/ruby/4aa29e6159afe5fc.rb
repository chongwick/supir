    s = "ab=ZZ\xFF".b.unpack1("M")
    assert_equal("ab=ZZ\xFF".b, s)
    assert_not_predicate(s, :ascii_only?)
    assert_predicate("ab=ZZ".b.unpack1("M"), :ascii_only?)
