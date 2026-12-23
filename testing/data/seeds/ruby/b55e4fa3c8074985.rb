    Hash.new(42).merge!( foo: :bar ).assoc(42).should == nil
    Hash.new{|h, k| h[k] = 42}.merge!( foo: :bar ).assoc(42).should == nil
