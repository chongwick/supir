    -> {
      Regexp.union(Regexp.new("a".encode("UTF-8"), Regexp::FIXEDENCODING),
                   "\u00A9".encode("ISO-8859-1"))
    }.should.raise(ArgumentError, 'incompatible encodings: UTF-8 and ISO-8859-1')
