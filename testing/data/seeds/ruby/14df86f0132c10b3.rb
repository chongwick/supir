    a = [1, 2]
    a[4].should == nil
    a.should == [1, 2]
    a[4, 0].should == nil
    a.should == [1, 2]
    a[6, 1].should == nil
    a.should == [1, 2]
    a[8...8].should == nil
    a.should == [1, 2]
    a[10..10].should == nil
    a.should == [1, 2]
