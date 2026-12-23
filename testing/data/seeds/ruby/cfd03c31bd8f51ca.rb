    /(?:|a)*/.match("aaa").to_a.should == [""]
    /(?:()|a)*/.match("aaa").to_a.should == ["", ""]
    /(|a)*/.match("aaa").to_a.should == ["", ""]
    /(()|a)*/.match("aaa").to_a.should == ["", "", ""]

    # Same expressions, but with backreferences, to force the use of non-DFA-based
    # engines.
    /()\1(?:|a)*/.match("aaa").to_a.should == ["", ""]
    /()\1(?:()|a)*/.match("aaa").to_a.should == ["", "", ""]
    /()\1(|a)*/.match("aaa").to_a.should == ["", "", ""]
    /()\1(()|a)*/.match("aaa").to_a.should == ["", "", "", ""]

    # Variations with other zero-width contents of the quantified
    # group: backreferences, capture groups, lookarounds
    /()(?:\1|a)*/.match("aaa").to_a.should == ["", ""]
    /()(?:()\1|a)*/.match("aaa").to_a.should == ["", "", ""]
    /()(?:(\1)|a)*/.match("aaa").to_a.should == ["", "", ""]
    /()(?:\1()|a)*/.match("aaa").to_a.should == ["", "", ""]
    /()(\1|a)*/.match("aaa").to_a.should == ["", "", ""]
    /()(()\1|a)*/.match("aaa").to_a.should == ["", "", "", ""]
    /()((\1)|a)*/.match("aaa").to_a.should == ["", "", "", ""]
    /()(\1()|a)*/.match("aaa").to_a.should == ["", "", "", ""]

    /(?:(?=a)|a)*/.match("aaa").to_a.should == [""]
    /(?:(?=a)()|a)*/.match("aaa").to_a.should == ["", ""]
    /(?:()(?=a)|a)*/.match("aaa").to_a.should == ["", ""]
    /(?:((?=a))|a)*/.match("aaa").to_a.should == ["", ""]
    /()\1(?:(?=a)|a)*/.match("aaa").to_a.should == ["", ""]
    /()\1(?:(?=a)()|a)*/.match("aaa").to_a.should == ["", "", ""]
    /()\1(?:()(?=a)|a)*/.match("aaa").to_a.should == ["", "", ""]
    /()\1(?:((?=a))|a)*/.match("aaa").to_a.should == ["", "", ""]

    # Variations with non-greedy loops.
    /(?:|a)*?/.match("aaa").to_a.should == [""]
    /(?:()|a)*?/.match("aaa").to_a.should == ["", nil]
    /(|a)*?/.match("aaa").to_a.should == ["", nil]
    /(()|a)*?/.match("aaa").to_a.should == ["", nil, nil]

    /()\1(?:|a)*?/.match("aaa").to_a.should == ["", ""]
    /()\1(?:()|a)*?/.match("aaa").to_a.should == ["", "", nil]
    /()\1(|a)*?/.match("aaa").to_a.should == ["", "", nil]
    /()\1(()|a)*?/.match("aaa").to_a.should == ["", "", nil, nil]

    /()(?:\1|a)*?/.match("aaa").to_a.should == ["", ""]
    /()(?:()\1|a)*?/.match("aaa").to_a.should == ["", "", nil]
    /()(?:(\1)|a)*?/.match("aaa").to_a.should == ["", "", nil]
    /()(?:\1()|a)*?/.match("aaa").to_a.should == ["", "", nil]
    /()(\1|a)*?/.match("aaa").to_a.should == ["", "", nil]
    /()(()\1|a)*?/.match("aaa").to_a.should == ["", "", nil, nil]
    /()((\1)|a)*?/.match("aaa").to_a.should == ["", "", nil, nil]
    /()(\1()|a)*?/.match("aaa").to_a.should == ["", "", nil, nil]

    /(?:(?=a)|a)*?/.match("aaa").to_a.should == [""]
    /(?:(?=a)()|a)*?/.match("aaa").to_a.should == ["", nil]
    /(?:()(?=a)|a)*?/.match("aaa").to_a.should == ["", nil]
    /(?:((?=a))|a)*?/.match("aaa").to_a.should == ["", nil]
    /()\1(?:(?=a)|a)*?/.match("aaa").to_a.should == ["", ""]
    /()\1(?:(?=a)()|a)*?/.match("aaa").to_a.should == ["", "", nil]
    /()\1(?:()(?=a)|a)*?/.match("aaa").to_a.should == ["", "", nil]
    /()\1(?:((?=a))|a)*?/.match("aaa").to_a.should == ["", "", nil]
