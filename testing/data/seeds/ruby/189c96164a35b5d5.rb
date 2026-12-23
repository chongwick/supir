    a = [1, 2, 3, 4]
    -> { a[-2, -1] = "" }.should.raise(IndexError)
    -> { a[0, -1] = ""  }.should.raise(IndexError)
    -> { a[2, -1] = ""  }.should.raise(IndexError)
    -> { a[4, -1] = ""  }.should.raise(IndexError)
    -> { a[10, -1] = "" }.should.raise(IndexError)
    -> { [1, 2, 3, 4,  5][2, -1] = [7, 8] }.should.raise(IndexError)
