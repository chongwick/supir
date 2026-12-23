    a = "string\n\r"
    a.freeze
    -> { a.chomp!(nil) }.should.raise(FrozenError)
    -> { a.chomp!("x") }.should.raise(FrozenError)
