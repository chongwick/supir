      -> {
        eval <<~RUBY
          case [0]
          in [a, a]
          end
        RUBY
      }.should.raise(SyntaxError, /duplicated variable name/)
