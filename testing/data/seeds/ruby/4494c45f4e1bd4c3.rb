    c = Class.new do
      define_method(:f) { 1.times{ break __callee__ } }
      def g; f end
    end
    c.new.g.should == :f
