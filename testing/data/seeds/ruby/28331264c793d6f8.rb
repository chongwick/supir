    h = { 1 => :a, 'a' => :a, 'the' => 'lang' }
    h.values.should.is_a?(Array)
    h.values.sort {|a, b| a.to_s <=> b.to_s}.should == [:a, :a, 'lang']
