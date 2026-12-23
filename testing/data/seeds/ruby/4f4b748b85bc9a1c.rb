    -> {
      "\x01\x10".unpack("H\x00H")
    }.should.raise(ArgumentError, /unknown unpack directive/)
