    Regexp.new("(a) # comment \\\n(b)", Regexp::EXTENDED).match("ab").to_a.should == ["ab", "a", "b"]
    Regexp.new("(x # comment \\\n)", Regexp::EXTENDED).match("x").to_a.should == ["x", "x"]
