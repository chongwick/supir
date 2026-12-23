    a = [1, 2, [3]]
    a.flatten!.should_not == nil
    a.should == [1, 2, 3]
