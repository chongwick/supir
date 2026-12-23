    line = nil
    superclass = Class.new do
      line = __LINE__ + 1
      def f
      end
    end
    subclass = Class.new(superclass) do
      private :f
    end

    method = subclass.new.method(:f)
    method.source_location[0].should =~ /#{__FILE__}/
    method.source_location[1].should == line
