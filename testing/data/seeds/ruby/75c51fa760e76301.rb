    -> {
      eval <<-ruby
        lambda {
          raise
        ensure
        }
      ruby
    }.should.raise(SyntaxError)
