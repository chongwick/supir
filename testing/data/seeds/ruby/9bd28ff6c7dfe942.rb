    set = Set[:a, :b, :c]
    set.join(' | ').should == "a | b | c"
