    begin
      Module.new do
        def self.method_removed(name)
          $method_removed = name
        end

        def test
          "test"
        end
        remove_method :test
      end

      $method_removed.should == :test
    ensure
      $method_removed = nil
    end
