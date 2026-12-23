    ary = [1, 2, 3]
    ary.concat([9, 10, 11]).should.equal?(ary)
    ary.should == [1, 2, 3, 9, 10, 11]
    ary.concat([])
    ary.should == [1, 2, 3, 9, 10, 11]
