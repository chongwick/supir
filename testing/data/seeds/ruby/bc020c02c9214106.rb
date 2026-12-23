              -> { (..10).step("a") }.should.raise(ArgumentError,
                "#step for non-numeric beginless ranges is meaningless")
