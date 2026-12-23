    a = b = 1
    assert_equal(2, Ractor.shareable_proc { proc { a + b }.call }.call)
