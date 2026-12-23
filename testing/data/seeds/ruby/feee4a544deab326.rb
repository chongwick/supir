    proc do |a, *b, c|
      [a, b, c]
    end.call.should == [nil, [], nil]
