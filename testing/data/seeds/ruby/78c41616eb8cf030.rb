    s = 'hello'
    s.delete_prefix!('hell').should.equal?(s)
    s.should == 'o'
