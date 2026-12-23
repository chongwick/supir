    my_string = Class.new(String) do
      def to_f() 1.2 end
    end

    Float(my_string.new("10")).should == 10.0
