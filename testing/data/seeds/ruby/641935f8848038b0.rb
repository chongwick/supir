    Proc.new { }.call.should == nil
    Proc.new { "hello" }.call.should == "hello"
