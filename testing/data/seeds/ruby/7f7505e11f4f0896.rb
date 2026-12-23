      -> { (..10).step(1) { break } }.should.raise(ArgumentError,
        "#step iteration for beginless ranges is meaningless")
