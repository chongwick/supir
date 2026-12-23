    -> {
      Regexp.union("\u00A9".encode("ISO-8859-1"),
                   Regexp.new("a".encode("UTF-8"), Regexp::FIXEDENCODING))
    }.should.raise(ArgumentError, 'incompatible encodings: ISO-8859-1 and UTF-8')
