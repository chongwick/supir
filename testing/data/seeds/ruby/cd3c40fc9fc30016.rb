    set = Set[:a, :b, :c]
    set.include?(:a).should == true
    set.include?(:e).should == false
