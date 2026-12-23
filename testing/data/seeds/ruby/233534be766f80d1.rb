          -> {
            eval("0b111110[..3]")
          }.should.raise(ArgumentError, /The beginless range for Integer#\[\] results in infinity/)
