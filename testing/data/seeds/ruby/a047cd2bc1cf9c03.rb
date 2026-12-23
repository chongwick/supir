    obj = Object.new
    class << obj
      private def coerce(n)
        [n, 10]
      end
    end

    (5 - obj).should == -5
