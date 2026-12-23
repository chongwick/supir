    $~ = nil

    'hello'.delete_suffix!('ello')
    $~.should == nil
