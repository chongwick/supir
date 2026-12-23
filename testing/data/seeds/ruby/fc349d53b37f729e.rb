begin
    buffer = IO::Buffer.new(8)
    ranges = [
      [[0, 4], [4, 4]],
      [[4, 4], [0, 4]],
      [[0, 2], [6, 2]],
      [[6, 2], [0, 2]],
    ]
    [:and!, :or!, :xor!].each do |operation|
      ranges.each do |left, right|
        buffer.set_string("abcdefgh")
        target = buffer.slice(*left)
        mask = buffer.slice(*right)
        original_mask = mask.get_string
        assert_same target, target.public_send(operation, mask)
        assert_equal original_mask, mask.get_string
      end
    end
  ensure
    buffer&.free
end
