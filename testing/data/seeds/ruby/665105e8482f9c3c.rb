    /()?/.match("").to_a.should == ["", ""]
    /(a*)?/.match("").to_a.should == ["", ""]
    /(a*)*/.match("").to_a.should == ["", ""]
    /(?:a|()){500,1000}/.match("a" * 500).to_a.should == ["a" * 500, ""]
