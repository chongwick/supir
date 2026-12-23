    a = [7, 9, 3, 5]
    a.map! { |i| i - 1 }.should.equal?(a)
    a.should == [6, 8, 2, 4]
