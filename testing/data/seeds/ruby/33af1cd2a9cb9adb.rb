      Encoding.default_internal = Encoding::IBM437
      1.to_s.encoding.should.equal?(Encoding::US_ASCII)
