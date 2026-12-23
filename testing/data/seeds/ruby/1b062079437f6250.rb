    klass = Class.new do
      define_method(:my_is_a?, ::Kernel.instance_method(:is_a?))
      alias_method :renamed_is_a?, :my_is_a?
    end
    klass.instance_method(:renamed_is_a?).original_name.should == :is_a?
