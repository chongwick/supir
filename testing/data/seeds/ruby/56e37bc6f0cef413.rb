    source = Class.new { def my_method; end }
    klass = Class.new(source) do
      define_method(:renamed, source.instance_method(:my_method))
      alias aliased renamed
    end
    klass.new.method(:renamed).original_name.should == :my_method
    klass.new.method(:aliased).original_name.should == :my_method
