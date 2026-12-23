begin
    buffer = IO::Buffer.new(4)
    buffer.set_string("test")
    slice = buffer.slice

    buffer.locked do
      assert_predicate slice, :locked?
      assert_same slice, slice.advance(1)
      assert_predicate slice, :locked?
      assert_equal "est", slice.get_string
    end
  ensure
    buffer&.free unless buffer&.null?
end
