      key = "ENV_REPLACE_SPEC_\u00DCBER"
      ENV[key] = "value"
      ENV.replace(key.b => "binary")
      ENV[key].should == "binary"
      ENV.replace(key.encode(Encoding::ISO_8859_1) => "latin1")
      ENV[key].should == nil
      ENV[key.encode(Encoding::ISO_8859_1)].should == "latin1"
