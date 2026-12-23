    case Object.new
    when Numeric then
      1
    when String then
      # ok
    else
      2
    end.should == 2
