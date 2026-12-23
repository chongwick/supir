    h1 = { a: 2, b: -1 }
    h2 = { a: -2, c: 1 }
    h1.merge!(h2) { |k,x,y| 3.14 }.should.equal?(h1)
    h1.should == { c: 1, b: -1, a: 3.14 }

    h1.merge!(h1) { nil }
    h1.should == { a: nil, b: nil, c: nil }
