    s = 'hello'
    s.delete_suffix!('ello').should.equal?(s)
    s.should == 'h'
