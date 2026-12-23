      subclass = Class.new(Hash) do
        def key?(key)
          super(key.to_s)
        end

        def [](key)
          super(key.to_s)
        end
      end

      obj = Object.new
      obj.define_singleton_method(:deconstruct_keys) do |*|
        h = subclass.new
        h["a"] = 1
        h
      end

      case obj
      in {b: 1}
        false
      in {a: 1}
        true
      end.should == true
