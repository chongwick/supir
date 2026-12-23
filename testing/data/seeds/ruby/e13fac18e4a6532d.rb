    -> {
      Regexp.union("a".encode("UTF-16LE"), "b".encode("UTF-16BE"))
    }.should.raise(ArgumentError, 'incompatible encodings: UTF-16LE and UTF-16BE')
