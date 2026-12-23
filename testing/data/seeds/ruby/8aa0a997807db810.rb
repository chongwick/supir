      str = "abc".freeze
      $/ = str
      $/.should.equal?(str)
