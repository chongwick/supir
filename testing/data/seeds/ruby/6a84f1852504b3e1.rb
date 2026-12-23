    locations1 = caller(0)
    locations2 = caller(2..-1)
    locations3 = caller(2..-2)
    locations1[2..-1].should == locations2
    locations1[2..-2].should == locations3
