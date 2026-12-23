    inner = IO::Buffer.new(IO::Buffer::PAGE_SIZE)
    slice = inner.slice(0, 8)
    inner.free

    assert_raise(ArgumentError) do
      slice.resize(16)
    end

    slice.resize(0)
    assert_predicate slice, :valid?
    assert_predicate slice, :null?
    assert_predicate slice, :empty?
