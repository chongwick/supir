    Class.new do
      attr_reader :a, :b
      instance_method(:a).should_not == instance_method(:b)
    end
