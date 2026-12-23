      type = Struct.new(:args)

      obj = type.new(args: 42)
      obj2 = type.new(42)

      obj.should == obj2
      obj.args.should == 42
      obj2.args.should == 42
