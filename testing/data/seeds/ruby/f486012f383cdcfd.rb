    subclass = Class.new(Array) do
      def []=(*)
        raise "[]= is called"
      end
    end

    array = subclass.new
    array.unshift(1)
    array.should == [1]
