      Encoding.default_internal = Encoding::IBM437
      5.47.to_s.encoding.should.equal?(Encoding::US_ASCII)
