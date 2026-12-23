    "a".index(/a/)
    $~.should_not == nil

    string = "blablabla"
    string.index(/bla/, string.length + 1)
    $~.should == nil
