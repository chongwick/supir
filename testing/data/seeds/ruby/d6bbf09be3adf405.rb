    Regexp.new("(?~foo)").match("hello").to_a.should == ["hello"]
    "foo".scan(Regexp.new("(?~foo)")).should == ["fo","o",""]
