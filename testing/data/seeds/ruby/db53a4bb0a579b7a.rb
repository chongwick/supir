    case 'abc'
    in ^(/a/)
      true
    end.should == true

    case 0
    in ^(0 + 0)
      true
    end.should == true
