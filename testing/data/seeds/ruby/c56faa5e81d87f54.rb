    ascii_order = Array.new(256) { |x| x.chr.to_sym }
    sort_order = ascii_order.sort
    sort_order.should == ascii_order
