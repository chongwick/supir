    $~ = nil

    'hello'.delete_prefix!('hell')
    $~.should == nil
