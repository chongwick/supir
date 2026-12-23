    -> {
      Regexp.union(Regexp.new("a".encode("UTF-16LE")), Regexp.new("\u00A9".encode("ISO-8859-1")))
    }.should.raise(ArgumentError, 'incompatible encodings: UTF-16LE and ISO-8859-1')
