      obj = Object.new; def obj.to_c; 1i end
      Complex(obj).should == Complex(0, 1)
