      Encoding.default_internal = nil
      str = +"あ"
      str.encode!.should.equal?(str)
