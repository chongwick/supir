        -> {
          Complex("NaN")
        }.should.raise(ArgumentError, 'invalid value for convert(): "NaN"')
