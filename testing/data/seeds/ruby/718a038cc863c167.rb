    s = "hello"
    s.freeze

    -> { s.sub!(/ROAR/) { "x" }    }.should.raise(FrozenError)
    -> { s.sub!(/e/) { "e" }       }.should.raise(FrozenError)
    -> { s.sub!(/[aeiou]/) { '*' } }.should.raise(FrozenError)
