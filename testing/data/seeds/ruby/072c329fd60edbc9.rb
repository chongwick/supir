      ENV["ENV_REPLACE_SPEC_\u00DCBER"] = "value"
      ENV.replace(ENV.to_hash)
      ENV["ENV_REPLACE_SPEC_\u00DCBER"].should == "value"
