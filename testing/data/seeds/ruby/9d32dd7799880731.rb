    array = [0, (), 2, (), 4]
    array.should.is_a?(Array)
    array[0].should == 0
    array[1].should == nil
    array[2].should == 2
    array[3].should == nil
    array[4].should == 4
