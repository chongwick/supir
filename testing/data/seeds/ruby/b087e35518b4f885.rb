    (1.0 <=> "1").should == nil
    (1.0 <=> "1".freeze).should == nil
    (1.0 <=> :one).should == nil
    (1.0 <=> true).should == nil
