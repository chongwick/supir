      Proc.new { |a, b| [a, b] }.call.should == [nil, nil]
      Proc.new { |a, b| [a, b] }.call(1).should == [1, nil]
