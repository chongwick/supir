    $~ = nil

    'hello'.slice!('ll')
    $~.should == nil
