    buffer = IO::Buffer.new(64)
    slice = buffer.slice(0, 8)

    slice.resize(0)
    refute_predicate slice, :null?
    assert_predicate slice, :empty?
    assert_predicate slice, :valid?
    assert_equal 64, buffer.size

    slice.resize(1)
    assert_equal 1, slice.size
    assert_predicate slice, :valid?
