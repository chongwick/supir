    klass = Class.new(BasicObject) do
      define_method :instance_of?, ::Object.instance_method(:instance_of?)
    end
    klass.new.instance_of?(klass).should == true
