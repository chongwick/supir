    s = 'hello'
    r = s.delete_suffix('!hello')
    r.should_not.equal? s
    r.should == s
    r = s.delete_suffix('ell')
    r.should_not.equal? s
    r.should == s
    r = s.delete_suffix('')
    r.should_not.equal? s
    r.should == s
