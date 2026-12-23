    slice = nil

    IO::Buffer.for(+"Hello World") do |buffer|
      slice = buffer.slice(0, 5)
      assert_predicate slice, :valid?
    end

    refute_predicate slice, :valid?
    assert_raise(IO::Buffer::InvalidatedError) {slice.get_string}
