    ary = [1, 2]
    ary.concat ary, ary
    ary.should == [1, 2, 1, 2, 1, 2]
