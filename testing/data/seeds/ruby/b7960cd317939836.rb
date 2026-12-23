      expected = ['special/ln/nondotfile']
      Dir.glob('special/*/nondotfile').should == expected
