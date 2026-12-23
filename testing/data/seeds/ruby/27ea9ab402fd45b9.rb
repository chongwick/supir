      ENV.replace({"ENV_SHIFT_SPEC_\u00DCBER" => "value"})
      pair = ENV.shift
      pair.first.b.should == "ENV_SHIFT_SPEC_\u00DCBER".b
      pair.last.should == "value"
      ENV["ENV_SHIFT_SPEC_\u00DCBER"].should == nil
