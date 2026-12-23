    case nil
    when false; "bad"
    when nil; "good"
    end.should == "good"
