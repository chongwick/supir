    array = [1, 'a', nil]
    array.should.is_a?(Array)
    array[0].should == 1
    array[1].should == 'a'
    array[2].should == nil
