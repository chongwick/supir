    [1].delete(1) {:not_found}.should == 1
    [].delete('a') {:not_found}.should == :not_found
