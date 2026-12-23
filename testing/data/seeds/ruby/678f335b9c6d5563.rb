    a = "hello"
    a.freeze

    -> { a.prepend "" }.should.raise(FrozenError)
    -> { a.prepend "test" }.should.raise(FrozenError)
