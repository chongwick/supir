      t = Time.new
      t.instance_variable_set(:@foo, 'bar')

      Marshal.load(Marshal.dump(t)).instance_variable_get(:@foo).should == 'bar'
