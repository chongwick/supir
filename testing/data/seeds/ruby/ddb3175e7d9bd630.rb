    h = nil
    deleting = false
    key_class = Class.new do
      define_method(:hash) { 1 }
      define_method(:==) do |other|
        return false unless other.instance_of?(self.class)
        if deleting
          deleting = false
          h.delete(other)
          true
        else
          equal?(other)
        end
      end
    end
    (0..40).each do |n|
      h = Hash.new(capacity: 16)
      n.times { |i| h[i] = i }
      h[key_class.new] = :v
      deleting = true
      assert_nil(h.assoc(key_class.new))
      assert_equal(n, h.size)
    end
