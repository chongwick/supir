    proc = eval('-> {}', nil, "foo", 100)
    proc.source_location.should == ["foo", 100]
