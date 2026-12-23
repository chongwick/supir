begin
    buffer = IO::Buffer.new(8)
    buffer.set_string("abcdefgh")
    [:and!, :or!, :xor!].each do |operation|
      [buffer, buffer.slice(4, 0)].each do |target|
        error = assert_raise(IO::Buffer::MaskError) do
          target.public_send(operation, buffer.slice(4, 0))
        end
        assert_equal "Zero-length mask given!", error.message
      end
    end
    assert_equal "abcdefgh", buffer.get_string
  ensure
    buffer&.free
end
