      result = Object.new.instance_eval(<<-CODE, __FILE__, __LINE__)
        autoload_relative :KSAutoloadRelativeD, "fixtures/autoload_relative_d.rb"
        KSAutoloadRelativeD.loaded
      CODE
      result.should == :ksautoload_d
