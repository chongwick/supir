    ary = [1, 2, 3, 4, 5]
    2.times { ary.shift }
    2.times { ary.pop }
    ary.concat([5, 6]).should == [3, 5, 6]
