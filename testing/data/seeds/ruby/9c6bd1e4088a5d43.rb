    /./.match("foo").to_a.should == ["f"]
    # Basic non-matching
    /./.match("").should == nil
    /./.match("\n").should == nil
    /./.match("\0").to_a.should == ["\0"]
