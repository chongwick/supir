      a = []
      ('A'..'D').reverse_each { |i| a << i }
      a.should == ['D','C','B','A']
