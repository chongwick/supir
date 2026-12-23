    obj = Object.new
    class << obj
      private def coerce(n)
        [n, 3]
      end
    end

    (6 + obj).should == 9
