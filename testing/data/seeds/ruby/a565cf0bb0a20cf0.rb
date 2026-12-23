      key = "ENV_DELETE_IF_SPEC_\u00DCBER"
      begin
        ENV[key] = "value"
        ENV.delete_if { |k, v| k.b == key.b }
        ENV[key].should == nil
      ensure
        ENV[key] = nil
      end
