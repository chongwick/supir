      re = /[\u{20}-\u{7E}]/
      re.source.encoding.should.equal?(Encoding::US_ASCII)
