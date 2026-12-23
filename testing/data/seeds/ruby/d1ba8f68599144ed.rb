    [ "a", "b", "c", "d", "e" ][-2].should == "d"

    a = [1, 2, 3, 4]

    a[-1].should == 4
    a[-2].should == 3
    a[-3].should == 2
    a[-4].should == 1
    a[-5].should == nil
    a[-10].should == nil

    a.should == [1, 2, 3, 4]
