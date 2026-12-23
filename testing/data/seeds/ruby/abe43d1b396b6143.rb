    b = eval('binding', nil, "foo", 100)
    b.source_location.should == ["foo", 100]
