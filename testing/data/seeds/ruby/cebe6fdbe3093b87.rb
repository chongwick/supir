          previous = GC.config
          GC.config({}).should == previous
