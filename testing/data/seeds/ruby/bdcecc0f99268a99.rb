    proc { true }.source_location.should == [__FILE__, __LINE__]
    Proc.new { true }.source_location.should == [__FILE__, __LINE__]
    -> { true }.source_location.should == [__FILE__, __LINE__]
