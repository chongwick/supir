    s = "--subbookkeeper--"
    -> { s.squeeze!("e-b") }.should.raise(ArgumentError)
    -> { s.squeeze!("^e-b") }.should.raise(ArgumentError)
