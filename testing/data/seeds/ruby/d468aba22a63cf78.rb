      -> {
        (...1).max
      }.should.raise(TypeError, 'cannot exclude end value with non Integer begin value')
