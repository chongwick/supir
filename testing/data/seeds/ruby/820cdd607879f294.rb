    klass = Class.new { define_method(:my_is_a?, ::Kernel.instance_method(:is_a?)) }
    klass.instance_method(:my_is_a?).original_name.should == :is_a?

    klass = Class.new { define_method(:my_kind_of?, ::Kernel.instance_method(:kind_of?)) }
    klass.instance_method(:my_kind_of?).original_name.should == :kind_of?
