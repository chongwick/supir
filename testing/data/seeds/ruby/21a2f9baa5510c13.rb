    /a+/.match("aaa").to_a.should == ["aaa"]
    /a+/.match("bbb").should == nil
    /<.+>/.match("<a>foo</a>").to_a.should == ["<a>foo</a>"] # it is greedy
