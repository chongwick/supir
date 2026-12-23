    a = [1]
    a.freeze
    -> { a.clear }.should.raise(FrozenError)
