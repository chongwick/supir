    line = nil
    klass = Class.new do
      line = __LINE__ + 1
      def f
      end
      define_method :g, instance_method(:f)
    end

    method = klass.new.method(:g)
    method.source_location[0].should =~ /#{__FILE__}/
    method.source_location[1].should == line
