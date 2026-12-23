    s = "\xDF".dup.force_encoding(Encoding::UTF_8)

    -> { s.split }.should.raise(ArgumentError)
    -> { s.split(':') }.should.raise(ArgumentError)
