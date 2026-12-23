    arr = [1,2,3]
    arr.delete_if.each_with_index { |a,b| false }
    arr.should == [1,2,3]
