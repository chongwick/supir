      ENV.replace("a" => "b", "c" => "d")
      ENV.to_h { |k, v| [k.to_sym, v.to_sym] }.should == { :a => :b, :c => :d }
