begin
    buffer = IO::Buffer.new(8)
    buffer.set_string("abcdefgh")
    slice = buffer.slice(1, 4)
    duplicate = slice.dup
    assert_instance_of IO::Buffer::Slice, duplicate
    assert_same buffer, duplicate.source
    duplicate.advance(1)
    assert_equal "cde", duplicate.get_string
    assert_equal "bcde", slice.get_string
    duplicate.set_string("XYZ")
    assert_equal "abXYZfgh", buffer.get_string
    assert_equal "bXYZ", slice.get_string
    slice.freeze
    assert_predicate slice.clone, :frozen?
    refute_predicate slice.clone(freeze: false), :frozen?
  ensure
    buffer&.free
end
