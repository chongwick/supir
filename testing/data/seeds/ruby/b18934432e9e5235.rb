    s = 'hello'
    s.delete_prefix!('ell').should == nil
    s.delete_prefix!('').should == nil
