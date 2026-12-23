    s = "hel-[()]-lo012^"

    -> { s.count("h-e") }.should.raise(ArgumentError)
    -> { s.count("^h-e") }.should.raise(ArgumentError)
