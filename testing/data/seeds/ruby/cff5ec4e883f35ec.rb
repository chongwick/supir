      -> {
        eval "def m(*); proc { |*| n(*) } end"
      }.should.raise(SyntaxError, /anonymous rest parameter is also used within block/)
