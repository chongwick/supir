      -> {
        eval "def m(&); proc { |&| n(&) } end"
      }.should.raise(SyntaxError, /anonymous block parameter is also used within block/)
