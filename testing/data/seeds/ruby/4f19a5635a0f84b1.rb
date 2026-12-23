    set = Set[:a, :b, :c]
    set.join(nil).should == "abc"
