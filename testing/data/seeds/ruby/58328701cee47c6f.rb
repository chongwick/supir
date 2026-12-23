    a = [1, 2, 3, 4]
    -> { a[-5] = ""      }.should.raise(IndexError)
    -> { a[-5, -1] = ""  }.should.raise(IndexError)
    -> { a[-5, 0] = ""   }.should.raise(IndexError)
    -> { a[-5, 1] = ""   }.should.raise(IndexError)
    -> { a[-5, 2] = ""   }.should.raise(IndexError)
    -> { a[-5, 10] = ""  }.should.raise(IndexError)

    -> { a[-5..-5] = ""  }.should.raise(RangeError)
    -> { a[-5...-5] = "" }.should.raise(RangeError)
    -> { a[-5..-4] = ""  }.should.raise(RangeError)
    -> { a[-5...-4] = "" }.should.raise(RangeError)
    -> { a[-5..10] = ""  }.should.raise(RangeError)
    -> { a[-5...10] = "" }.should.raise(RangeError)

    # ok
    a[0..-9] = [1]
    a.should == [1, 1, 2, 3, 4]
