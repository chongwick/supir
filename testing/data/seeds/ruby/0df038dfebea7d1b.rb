          a = 1
          -> {
            eval "proc { |a=a| a }"
          }.should.raise(SyntaxError)
