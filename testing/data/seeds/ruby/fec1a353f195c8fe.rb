    -> {
      "\x01\x02\x03".unpack("w\x00w")
    }.should.raise(ArgumentError, /unknown unpack directive/)
