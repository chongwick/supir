    wrapper = Module.new do
      def initialize(...)
        super(...)
      end
    end

    klass = Class.new(Struct.new(:a)) { prepend wrapper }
    s = klass.new("x")
    s.a.should == "x"
