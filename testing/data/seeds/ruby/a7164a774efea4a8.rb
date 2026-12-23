    str = "abcde"
    -> { str["g"] = "h" }.should.raise(IndexError)
