      range = (0...Float::INFINITY)
      -> { range.minmax }.should.raise(TypeError, 'cannot exclude non Integer end value')
