    h = Hash.new { 'Paris' }
    p = h.default_proc
    p.call(1).should == 'Paris'
