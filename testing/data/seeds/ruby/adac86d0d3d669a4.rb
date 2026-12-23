    -> {
      [0xE0].pack('C').force_encoding("ISO-8859-1").unicode_normalize!
    }.should.raise(Encoding::CompatibilityError)
