    a = []
    "abc".upto("abc") { |s| a << s }
    a.should == ["abc"]
