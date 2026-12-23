    x = [1, 2, 3, 4]
    y = []

    # iterator over array
    for i in x
      y.push i
    end
    assert_equal(x, y)
