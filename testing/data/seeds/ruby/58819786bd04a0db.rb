begin
    buffer = IO::Buffer.for("abcdef").dup
    parent = buffer.slice(1, 5)
    slice = parent.slice(1, 4)

    assert_same slice, slice.advance(2)
    assert_equal 2, slice.size
    assert_equal "ef", slice.get_string
    assert_equal "bcdef", parent.get_string
    assert_equal "abcdef", buffer.get_string
  ensure
    buffer&.free unless buffer&.null?
end
