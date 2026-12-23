    Proc.new { "test!" }.call.should == "test!"
    -> { "test!" }.call.should == "test!"
    proc { "test!" }.call.should == "test!"
