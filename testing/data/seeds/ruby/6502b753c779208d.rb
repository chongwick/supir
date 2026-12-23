    Hash.new(42).merge!( foo: :bar ).rassoc(42).should == nil
    Hash.new{|h, k| h[k] = 42}.merge!( foo: :bar ).rassoc(42).should == nil
