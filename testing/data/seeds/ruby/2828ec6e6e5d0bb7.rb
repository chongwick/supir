    a = [ [ 1, [2, '3'] ] ]
    a.dig(0, 0).should == 1
    a.dig(0, 1, 1).should == '3'
    a.dig(0, -1, 0).should == 2
