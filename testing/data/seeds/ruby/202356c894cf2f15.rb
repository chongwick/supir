    s = ""
    -> { /(#{s}/ }.should.raise(RegexpError)
    s = "("
    -> { /#{s}/ }.should.raise(RegexpError)
