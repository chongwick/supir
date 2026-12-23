          input = "chilled"
          input.freeze
          -> {
            -> {
              input << "mutated"
            }.should.raise(FrozenError)
          }.should_not complain(/literal string will be frozen in the future/)
