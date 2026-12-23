    [ "a", "b", "c", "d", "e" ][-2, 2].should == ["d", "e"]

    a = [1, 2, 3, 4]

    a[-1, 0].should == []
    a[-1, 1].should == [4]
    a[-1, 2].should == [4]
    a[-1, -1].should == nil

    a[-2, 0].should == []
    a[-2, 1].should == [3]
    a[-2, 2].should == [3, 4]
    a[-2, 4].should == [3, 4]
    a[-2, -1].should == nil

    a[-4, 0].should == []
    a[-4, 1].should == [1]
    a[-4, 2].should == [1, 2]
    a[-4, 4].should == [1, 2, 3, 4]
    a[-4, 6].should == [1, 2, 3, 4]
    a[-4, -1].should == nil

    a[-5, 0].should == nil
    a[-5, 1].should == nil
    a[-5, 10].should == nil
    a[-5, -1].should == nil

    a.should == [1, 2, 3, 4]
