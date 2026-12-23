    ary = [1, 2, 3]
    other = [:a, :b, :c]
    ary.replace(other)
    ary.should == [:a, :b, :c]
    ary << :d
    ary.should == [:a, :b, :c, :d]
    other.should == [:a, :b, :c]
