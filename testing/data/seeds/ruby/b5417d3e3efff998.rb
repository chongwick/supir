    a = ['a', 'b', 'c']
    a[0, 2] = 'd'.freeze
    a.should == ['d', 'c']
