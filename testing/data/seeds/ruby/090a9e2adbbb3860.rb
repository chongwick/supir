    begin
      Module.new.public_instance_method(:missing)
    rescue NameError => e
      e.name.should == :missing
    end
