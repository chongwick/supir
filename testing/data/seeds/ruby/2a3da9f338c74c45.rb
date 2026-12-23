        -> {
          Complex("Infinity")
        }.should.raise(ArgumentError, 'invalid value for convert(): "Infinity"')

        -> {
          Complex("-Infinity")
        }.should.raise(ArgumentError, 'invalid value for convert(): "-Infinity"')
