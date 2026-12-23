    a = "hello"
    a.freeze

    -> { a.delete!("")            }.should.raise(FrozenError)
    -> { a.delete!("aeiou", "^e") }.should.raise(FrozenError)
