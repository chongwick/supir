    c = true
    a = []
    while c
      a[1] ||= begin
        break if c
        c = false
      end
    end.should == nil
