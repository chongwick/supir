    case 'a'
    when (raise if 2+2 == 3; /a/)
      :called
    end.should == :called
