    pr = :to_s.to_proc
    pr.source_location.should == nil
