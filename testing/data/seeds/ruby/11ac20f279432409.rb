    case "a"
    when String
      'foo'
    when Symbol
      'bar'
    end.should == 'foo'
