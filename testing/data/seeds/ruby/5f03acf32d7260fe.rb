    -> {
      [:a, :b, :b, :c].count(:b) { |e| e.size > 10 }.should == 2
    }.should complain(/given block not used/)
