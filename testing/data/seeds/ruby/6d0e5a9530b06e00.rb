    s = "\u{3042}".encode("iso-2022-jp")
    assert_equal(s, s.scrub)
    assert_equal(s, s.force_encoding("iso-2022-jp").scrub("?"))
