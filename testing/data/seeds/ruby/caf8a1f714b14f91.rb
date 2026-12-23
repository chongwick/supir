    pr = :to_s.to_proc
    pr.parameters.should == [[:req], [:rest]]
