          enum = 1.upto("A")
          -> { enum.size }.should.raise(ArgumentError)
          enum = 1.upto(nil)
          -> { enum.size }.should.raise(ArgumentError)
