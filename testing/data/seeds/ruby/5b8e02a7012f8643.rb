      -> {
        eval "def m(**); proc { |**| n(**) } end"
      }.should.raise(SyntaxError, /anonymous keyword rest parameter is also used within block/)
