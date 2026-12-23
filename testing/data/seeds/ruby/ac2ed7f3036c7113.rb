    /(?=5)/.to_s.should == "(?-mix:(?=5))"
    /(?!5)/.to_s.should == "(?-mix:(?!5))"
