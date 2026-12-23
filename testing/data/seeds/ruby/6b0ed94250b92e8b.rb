          a = 1
          -> {
            eval "-> (a=a) { a }"
          }.should.raise(SyntaxError)
