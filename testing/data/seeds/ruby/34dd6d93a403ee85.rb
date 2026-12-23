      ENV["ENV_REPLACE_SPEC_\u00DCBER"] = "value"
      ENV.replace("foo" => "0")
      ENV["ENV_REPLACE_SPEC_\u00DCBER"].should == nil
