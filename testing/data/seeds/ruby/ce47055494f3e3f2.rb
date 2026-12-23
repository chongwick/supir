    s = "©".dup.force_encoding("US-ASCII")
    -> { s.ord }.should.raise(ArgumentError, "invalid byte sequence in US-ASCII")
