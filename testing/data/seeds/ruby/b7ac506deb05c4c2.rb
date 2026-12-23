    -> {
      "\x80\x00".unpack("B\x00B")
    }.should.raise(ArgumentError, /unknown unpack directive/)
