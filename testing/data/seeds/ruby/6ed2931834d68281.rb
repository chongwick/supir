          GC.config.should.include?(:rgengc_allow_full_mark)
          GC.config[:rgengc_allow_full_mark].should == true
