    h1 = { a: 1, b: 2 }
    # AR hash
    h2 = { a: 1 }
    # Replace AR hash with AR hash
    h1.replace(h2)
    assert_equal(h2, h1)
