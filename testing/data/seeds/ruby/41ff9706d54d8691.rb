    -> {
      Regexp.union(Regexp.new("a".encode("UTF-16LE")),
                   Regexp.new("b".encode("UTF-16BE")))
    }.should.raise(ArgumentError, 'incompatible encodings: UTF-16LE and UTF-16BE')
