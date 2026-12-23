    h1 = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7 }
    # ST hash
    h2 = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9 }
    # Replace AR hash with ST hash
    h1.replace(h2)
    assert_equal(h2, h1)
