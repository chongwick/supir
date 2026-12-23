    c = Class.new do
       def self.get(_, _, h, &block)
         h[1]
       end

      ruby2_keywords def get(*args, &block)
        self.class.get(*args, &block)
      end
    end

    assert_equal 2, c.new.get(true, {}, 1 => 2)
