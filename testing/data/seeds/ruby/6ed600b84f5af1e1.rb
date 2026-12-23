    case
    when *[false]
      "foo"
    when *[true]
      "bar"
    end.should == "bar"
