    result = { a: 1 }.merge!({ b: 2 }, { c: 3 }, { d: 4 })
    result.should == { a: 1, b: 2, c: 3, d: 4 }
