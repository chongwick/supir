    /(?<three_digits>[0-9]{3})-\k<three_digits>/.match("123-123")[0].should == "123-123"
    /(?<three_digits>[0-9]{3})-\k<three_digits>/.match("123-456").should == nil
    # However, subexpression calls reuse the previous expression and can match a different
    # string.
    /(?<three_digits>[0-9]{3})-\g<three_digits>/.match("123-456")[0].should == "123-456"
