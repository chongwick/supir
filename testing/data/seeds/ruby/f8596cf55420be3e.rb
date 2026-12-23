    -> {
      "\x01\x10".unpack("h\x00h")
    }.should.raise(ArgumentError, /unknown unpack directive/)
