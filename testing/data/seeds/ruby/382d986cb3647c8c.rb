      expected = %w[
        deeply/nondotfile
        special/ln/nondotfile
        subdir_one/nondotfile
        subdir_two/nondotfile
      ]
      Dir.glob('**/*/nondotfile').sort.should == expected
