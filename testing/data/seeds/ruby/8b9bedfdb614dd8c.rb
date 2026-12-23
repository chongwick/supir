    s = "hello"
    s.freeze

    -> { s.gsub!(/ROAR/)    { "x" } }.should.raise(FrozenError)
    -> { s.gsub!(/e/)       { "e" } }.should.raise(FrozenError)
    -> { s.gsub!(/[aeiou]/) { '*' } }.should.raise(FrozenError)
