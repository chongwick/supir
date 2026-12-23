    -> {
      eval <<~RUBY
        case 0
        in 1 + 1
          true
        end
      RUBY
    }.should.raise(SyntaxError, /unexpected|expected a delimiter after the patterns of an `in` clause/)
