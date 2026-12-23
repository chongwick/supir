      str = +"abc"
      $/ = str
      $/.should.equal?(str)
