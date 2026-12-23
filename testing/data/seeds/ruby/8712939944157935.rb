    obj = Class.new do
      def each(&b)
        [3,4].each(&b)
      end
    end.new

    [1, 2].zip(obj).should == [[1, 3], [2, 4]]
