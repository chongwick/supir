    -> {
      "\x01\x00".unpack("b\x00b")
    }.should.raise(ArgumentError, /unknown unpack directive/)
