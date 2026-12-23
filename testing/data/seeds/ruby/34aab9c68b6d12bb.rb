      str = +"abc"
      result = str.encode!(Encoding::BINARY)
      result.encoding.should.equal?(Encoding::BINARY)
      result.should.equal?(str)
