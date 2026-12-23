    s = 'hello'
    r = s.delete_prefix('hello!')
    r.should_not.equal? s
    r.should == s
    r = s.delete_prefix('ell')
    r.should_not.equal? s
    r.should == s
    r = s.delete_prefix('')
    r.should_not.equal? s
    r.should == s
