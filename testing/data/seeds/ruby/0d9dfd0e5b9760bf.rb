    str = +"abc"
    str.should_not_receive(:to_s)

    [str].inspect.should == '["abc"]'
