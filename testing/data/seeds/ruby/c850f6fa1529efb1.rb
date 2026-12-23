    ary = [1, 2, 3]
    ary[1...1] = []
    ary.should == [1, 2, 3]
