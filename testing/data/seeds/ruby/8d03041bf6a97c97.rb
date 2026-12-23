    s = "abcdefghijklmnopqR".freeze
    -> { s.tr!("cdefg", "12") }.should.raise(FrozenError)
    -> { s.tr!("R", "S")      }.should.raise(FrozenError)
    -> { s.tr!("", "")        }.should.raise(FrozenError)
