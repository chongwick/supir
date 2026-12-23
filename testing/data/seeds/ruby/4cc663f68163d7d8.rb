      Encoding.default_internal = nil
      str = +"abc"
      str.encode!.should.equal?(str)
