    array = [1]
    array.shift
    array.reject! { |x| true }.should == nil
