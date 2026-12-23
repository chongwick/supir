      obj = Object.new
      obj_another = Object.new

      def obj.hash; 42 end
      def obj_another.hash; 42 end
      def obj_another.eql?(o) hash == o.hash end

      set = Set["a", "b", "c", obj]
      set.include?(obj_another).should == true
