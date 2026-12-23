    hash = {a: 1, b: 2}

    hash.deconstruct_keys([:a, :b]).should.equal? hash
