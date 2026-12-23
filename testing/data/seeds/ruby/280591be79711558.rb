    e = RuntimeError.new
    e.should == e.exception(e)
