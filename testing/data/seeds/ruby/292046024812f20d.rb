      -> {
        case [0, 1]
        in [0, 1] if false
        end
      }.should.raise(NoMatchingPatternError, /\[0, 1\]/)
