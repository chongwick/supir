    h = [[nil, [nil, nil, 42]]]
    h[0].should_receive(:dig).with(1, 2).and_return(42)
    h.dig(0, 1, 2).should == 42
