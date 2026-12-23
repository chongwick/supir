    begin
      Module.new do
        def self.method_undefined(name)
          $method_undefined = name
        end

        def test
          "test"
        end
        undef_method :test
      end

      $method_undefined.should == :test
    ensure
      $method_undefined = nil
    end
