    (() or true).should == true
    (() or false).should == false
    (true or ()).should == true
    (false or ()).should == nil
    (() or ()).should == nil
