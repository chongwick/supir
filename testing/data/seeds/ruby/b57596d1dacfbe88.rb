      Encoding.default_internal = nil
      1.to_s.encoding.should.equal?(Encoding::US_ASCII)
