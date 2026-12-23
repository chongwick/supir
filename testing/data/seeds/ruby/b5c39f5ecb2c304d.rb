    /(a|\2b|())*/.match("aaabbb").to_a.should == ["aaabbb", "", ""]
    /(a|\2b|()){2,4}/.match("aaabbb").to_a.should == ["aaa", "", ""]

    # Two empty iterations between a's and b's.
    /(a|\2b|\3()|())*/.match("aaabbb").to_a.should == ["aaabbb", "", "", ""]
    /(a|\2b|\3()|()){2,4}/.match("aaabbb").to_a.should == ["aaa", "", nil, ""]

    # Check that the empty iteration correctly updates the loop counter.
    /(a|\2b|()){20,24}/.match("a" * 20 + "b" * 5).to_a.should == ["a" * 20 + "b" * 3, "b", ""]

    # Variations with non-greedy loops.
    /(a|\2b|())*?/.match("aaabbb").to_a.should == ["", nil, nil]
    /(a|\2b|()){2,4}/.match("aaabbb").to_a.should == ["aaa", "", ""]
    /(a|\2b|\3()|())*?/.match("aaabbb").to_a.should == ["", nil, nil, nil]
    /(a|\2b|\3()|()){2,4}/.match("aaabbb").to_a.should == ["aaa", "", nil, ""]
    /(a|\2b|()){20,24}/.match("a" * 20 + "b" * 5).to_a.should == ["a" * 20 + "b" * 3, "b", ""]
