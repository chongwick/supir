    -> do
      [0xE0].pack('C').force_encoding("ISO-8859-1").unicode_normalize(:nfd)
    end.should.raise(Encoding::CompatibilityError)
