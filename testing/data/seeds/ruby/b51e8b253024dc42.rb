    "hello" =~ /l+/
    $~.to_a.should == ["ll"]
