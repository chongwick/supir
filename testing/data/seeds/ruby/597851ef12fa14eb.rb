          enum = 1.downto("A")
          -> { enum.size }.should.raise(ArgumentError)
          enum = 1.downto(nil)
          -> { enum.size }.should.raise(ArgumentError)
