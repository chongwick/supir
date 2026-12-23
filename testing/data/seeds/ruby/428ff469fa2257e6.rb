    /()?/.match("").to_a.should == ["", ""]
    /(a*)?/.match("").to_a.should == ["", ""]
    /(a*)*/.match("").to_a.should == ["", ""]
    # The bounds are high to avoid DFA-based matchers in implementations
    # and to check backtracking behavior.
    /(?:a|()){500,1000}/.match("a" * 500).to_a.should == ["a" * 500, ""]

    # Variations with non-greedy loops.
    /()??/.match("").to_a.should == ["", nil]
    /(a*?)?/.match("").to_a.should == ["", ""]
    /(a*)??/.match("").to_a.should == ["", nil]
    /(a*?)??/.match("").to_a.should == ["", nil]
    /(a*?)*/.match("").to_a.should == ["", ""]
    /(a*)*?/.match("").to_a.should == ["", nil]
    /(a*?)*?/.match("").to_a.should == ["", nil]
