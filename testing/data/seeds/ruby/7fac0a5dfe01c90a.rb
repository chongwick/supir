    s = "hello".freeze
    -> { s.tr_s!("el", "ar") }.should.raise(FrozenError)
    -> { s.tr_s!("l", "r")   }.should.raise(FrozenError)
    -> { s.tr_s!("", "")     }.should.raise(FrozenError)
