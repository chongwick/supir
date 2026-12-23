      key = "ENV_DELETE_SPEC_\u00DCBER"
      ENV[key] = "bar"
      ENV.delete(key.b).should == "bar"
      ENV[key].should == nil
