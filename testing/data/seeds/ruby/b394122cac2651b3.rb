    case [0, 1]
    in [0] then :foo
    in [0, 1] then :bar
    end.should == :bar
