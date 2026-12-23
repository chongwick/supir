    a = "string\n\r"
    a.freeze

    -> { a.chomp! }.should.raise(FrozenError)
