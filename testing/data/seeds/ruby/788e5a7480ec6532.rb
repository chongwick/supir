      orig = ENV.to_hash
      begin
        ENV["ENV_CLEAR_SPEC_\u00DCBER"] = "value"
        ENV.clear
        ENV.size.should == 0
        ENV["ENV_CLEAR_SPEC_\u00DCBER"].should == nil
      ensure
        ENV.replace orig
      end
