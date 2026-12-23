    [ "a", "b", "c", "d", "e" ][2, 3].should == ["c", "d", "e"]

    a = [1, 2, 3, 4]

    a[0, 0].should == []
    a[0, 1].should == [1]
    a[0, 2].should == [1, 2]
    a[0, 4].should == [1, 2, 3, 4]
    a[0, 6].should == [1, 2, 3, 4]
    a[0, -1].should == nil
    a[0, -2].should == nil
    a[0, -4].should == nil

    a[2, 0].should == []
    a[2, 1].should == [3]
    a[2, 2].should == [3, 4]
    a[2, 4].should == [3, 4]
    a[2, -1].should == nil

    a[4, 0].should == []
    a[4, 2].should == []
    a[4, -1].should == nil

    a[5, 0].should == nil
    a[5, 2].should == nil
    a[5, -1].should == nil

    a[6, 0].should == nil
    a[6, 2].should == nil
    a[6, -1].should == nil

    a.should == [1, 2, 3, 4]
