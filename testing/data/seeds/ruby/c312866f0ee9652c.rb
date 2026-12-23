        -> {
          Enumerator.new { |y| y.<<(1, 2) }.to_a
        }.should.raise(ArgumentError, "wrong number of arguments (given 2, expected 1)")
