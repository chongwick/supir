    "a".match(eval("/\P{L}/")).should == nil
    "1".match(eval("/\P{N}/")).should == nil
