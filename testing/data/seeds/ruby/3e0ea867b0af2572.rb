begin
    buffer = IO::Buffer.new(8)
    buffer.set_string("abcdefgh")
    [:and!, :or!, :xor!].each do |operation|
      [0, 4, 8].each do |offset|
        view = buffer.slice(offset, 0)
        assert_same view, view.public_send(operation, buffer)
        assert_predicate view, :empty?
        assert_equal "abcdefgh", buffer.get_string
      end
      assert_raise(IO::Buffer::MaskError) {buffer.slice(2, 2).public_send(operation, buffer)}
      assert_raise(IO::Buffer::MaskError) {buffer.public_send(operation, buffer.slice(0, 0))}
    end
  ensure
    buffer&.free
end
