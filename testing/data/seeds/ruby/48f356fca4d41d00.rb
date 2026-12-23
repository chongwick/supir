    h = {}
    h[:foo] = :bar
    h.compare_by_identity.should.equal? h
