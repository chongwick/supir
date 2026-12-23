          input = :chilled.to_s
          input.freeze
          -> {
            -> {
              input << "mutated"
            }.should.raise(FrozenError)
          }.should_not complain(/string returned by :chilled\.to_s will be frozen in the future/)
