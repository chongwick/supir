    h = nil
    adding = false
    key_class = Class.new do
      define_method(:hash) { 1 }
      define_method(:eql?) do |_|
        if adding
          adding = false
          h.clear
          h[self] = :v
        end
        false
      end
    end
    (0..40).each do |n|
      h = {}
      n.times { |i| h[i] = i }
      h[key_class.new] = :v
      adding = true
      key = key_class.new
      h[key] = :w
      assert_equal([key], h.keys)
      assert_equal(:w, h[key])
    end
