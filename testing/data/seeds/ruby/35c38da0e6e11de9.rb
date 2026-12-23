    fallback = Object.new
    def fallback.[](x)
      "U+%.4X" % x.unpack("U")
    end
    assert_equal("U+3042", "\u{3042}".encode("US-ASCII", fallback: fallback))
