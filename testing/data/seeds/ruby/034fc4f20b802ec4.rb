    klass = Class.new do
      def initialize
        yield
      end
    end

    klass.new { break 42 }.should == 42
