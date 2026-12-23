    a = [1, 2, 3, 4]
    b = [1, 2, 3, 4]
    a.freeze
    aa = a.clone
    bb = b.clone

    aa.should.frozen?
    bb.should_not.frozen?
