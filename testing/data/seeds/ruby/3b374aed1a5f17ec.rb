        type = Struct.new(:a, :b)
        -> { type.new("a", "b", c: "c") }.should.raise(ArgumentError, "struct size differs")
