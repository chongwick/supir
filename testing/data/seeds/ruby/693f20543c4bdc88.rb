    klass = Class.new { define_method(:my_inspect, ::Kernel.instance_method(:inspect)) }
    klass.instance_method(:my_inspect).original_name.should == :inspect
