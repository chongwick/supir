    a = [1, 2, 3]
    a.should_not.frozen?
    a.freeze
    a.should.frozen?
