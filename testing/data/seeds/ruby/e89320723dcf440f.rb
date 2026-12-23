    h = { _1: 'a', _2: '3' }
    h.merge!(_1: '9', _9: 2).should.equal?(h)
    h.should == { _1: "9", _2: "3", _9: 2 }
