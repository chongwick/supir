    h = { a: 1, b: 2, c: 3 }
    h.select! { |k,v| false }.should.equal?(h)
    h.should == {}
