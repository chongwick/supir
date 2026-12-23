    s = "\x80".dup.force_encoding('UTF-8')
    -> { s =~ /./ }.should.raise(ArgumentError, "invalid byte sequence in UTF-8")
