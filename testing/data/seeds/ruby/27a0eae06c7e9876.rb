    str = "abcd".freeze
    -> { str.force_encoding(str.encoding) }.should.raise(FrozenError)
