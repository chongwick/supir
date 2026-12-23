    "a".match(/[[:xdigit:]]/).to_a.should == ["a"]
    "F".match(/[[:xdigit:]]/).to_a.should == ["F"]
