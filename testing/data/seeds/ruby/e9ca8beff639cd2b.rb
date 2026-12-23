      Encoding.default_internal = nil
      1.23.to_s.encoding.should.equal?(Encoding::US_ASCII)
