    a = []
    "a".upto("d", true) { |s| a << s}
    a.should == ["a", "b", "c"]
