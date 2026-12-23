    class OFor
      attr_accessor :target
    end

    ofor = OFor.new
    m = [1,2,3]
    n = 0
    eval <<~RUBY
      for ofor&.target in m
        n += 1
      end
    RUBY
    ofor.target.should == 3
    n.should == 3
