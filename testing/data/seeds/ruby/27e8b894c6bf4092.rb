    orig = Encoding.list.map { |e| e.name }
    orig.should == orig.uniq
