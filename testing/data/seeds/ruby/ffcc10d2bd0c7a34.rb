    big = 10_000_000_000
    case big
    when 10_000_000_000; true
    else                 false
    end.should == true

    case -3_000_000_000
    when -3_000_000_000; true
    else                 false
    end.should == true
