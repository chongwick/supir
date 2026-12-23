    case 1
    when true; "bad"
    when Integer; "good"
    end.should == "good"
