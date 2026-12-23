      code = "caller_locations(0)[0].absolute_path"

      eval(code, nil, "foo.rb").should == nil
      eval(code, nil, "foo/bar.rb").should == nil
