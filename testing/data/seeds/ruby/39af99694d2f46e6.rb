      key = "ENV_ELEMENT_SET_SPEC_\u00DCBER"
      begin
        ENV[key.b] = "bar"
        ENV[key].should == "bar"
      ensure
        ENV[key] = nil
      end
