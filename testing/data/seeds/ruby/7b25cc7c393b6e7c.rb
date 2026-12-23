    fallback = Hash.new {|h, x| "U+%.4X" % x.unpack("U")}
    assert_equal("U+3042", "\u{3042}".encode("US-ASCII", fallback: fallback))
