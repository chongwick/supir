begin
    buffer = IO::Buffer.new(8)
    buffer.set_string("abcdefgh")
    parent = buffer.slice(1, 6)
    child = parent.slice(1, 2)
    encoding = Object.new
    encoding.define_singleton_method(:to_str) do
      parent.advance(1)
      "BINARY"
    end

    assert_equal "de", child.get_string(0, 2, encoding)
    refute_predicate buffer, :locked?
  ensure
    buffer&.free
end
