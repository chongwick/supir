begin
    buffer = IO::Buffer.new(8)
    buffer.set_string("abcdefgh")
    ranges = [
      [[0, 4], [0, 4]],
      [[0, 4], [2, 4]],
      [[2, 4], [0, 4]],
      [[1, 6], [2, 2]],
      [[2, 2], [1, 6]],
    ]
    [:and!, :or!, :xor!].each do |operation|
      ranges.each do |left, right|
        error = assert_raise(IO::Buffer::MaskError) do
          buffer.slice(*left).public_send(operation, buffer.slice(*right))
        end
        assert_equal "Mask overlaps source buffer!", error.message
      end
      assert_equal "abcdefgh", buffer.get_string
    end
  ensure
    buffer&.free
end
