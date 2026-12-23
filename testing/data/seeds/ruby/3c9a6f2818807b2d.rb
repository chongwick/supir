      klass = Class.new
      class << klass
        private
        define_method(:meta) do
          define_method(:foo) { :foo }
        end
      end

      klass.send :meta
      klass.new.foo.should == :foo
