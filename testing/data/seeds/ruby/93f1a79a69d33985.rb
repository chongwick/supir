    ary = [1, 2, 3, 4]
    3.times { ary.shift }
    ary.concat([5, 6]).should == [4, 5, 6]
