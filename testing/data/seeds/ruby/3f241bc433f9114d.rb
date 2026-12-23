    /foo/ =~ "TEST123"
    Regexp.last_match(:test).should == nil
    Regexp.last_match(1).should == nil
    Regexp.last_match(Object.new).should == nil
    Regexp.last_match("test").should == nil
