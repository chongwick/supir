      re = /[\u{20}-\u{7EE}]/
      re.source.encoding.should.equal?(Encoding::UTF_8)
