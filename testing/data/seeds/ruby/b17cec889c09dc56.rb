    str = "abcd".freeze
    -> { str.insert(4, '')  }.should.raise(FrozenError)
    -> { str.insert(4, 'X') }.should.raise(FrozenError)
