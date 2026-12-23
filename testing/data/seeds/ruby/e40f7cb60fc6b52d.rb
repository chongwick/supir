      Encoding.default_internal = nil
      str = +"abc"
      str.encode!(invalid: :replace).should.equal?(str)
