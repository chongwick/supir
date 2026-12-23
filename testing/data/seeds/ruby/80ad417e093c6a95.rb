    h = Hash.new(5)
    h[:a] = nil
    h[:a].should == nil

    h = Hash.new { 5 }
    h[:a] = nil
    h[:a].should == nil
