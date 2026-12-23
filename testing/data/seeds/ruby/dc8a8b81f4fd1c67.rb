      -> {
        eval <<-ruby
          a = 1 rescue RuntimeError 2
        ruby
      }.should.raise(SyntaxError)
