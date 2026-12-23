    a = ""
    a.freeze
    -> { a.chop! }.should.raise(FrozenError)
