    $a = /a/
    case 'abc'
    in ^$a
      true
    end.should == true
