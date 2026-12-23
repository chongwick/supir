    hash = { a: 1 }
    merged = hash.merge

    merged.should.eql?(hash)
    merged.should_not.equal?(hash)
