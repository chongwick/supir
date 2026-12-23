              -> { Range.new(nil, nil).step(1) }.should.raise(ArgumentError,
                "#step for non-numeric beginless ranges is meaningless")
