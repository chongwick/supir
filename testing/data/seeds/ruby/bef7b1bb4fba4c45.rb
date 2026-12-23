    method = [].method(:<<)
    proc = method.to_proc

    proc.source_location.should == nil
