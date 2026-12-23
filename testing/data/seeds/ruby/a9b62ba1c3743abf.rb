    if false then 123
    else 456
    end.should == 456

    if false then 123; else 456; end.should == 456
