    a = [1, 2, 3]
    a.rotate.should_not.equal?(a)
    a = []
    a.rotate(0).should_not.equal?(a)
