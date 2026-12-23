    two = eval '1.+ (raise("Error") rescue 1)'
    two.should == 2
