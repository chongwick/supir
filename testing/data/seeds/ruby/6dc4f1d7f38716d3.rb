      expected = %w[
        deeply/nondotfile
        nondotfile
        subdir_one/nondotfile
        subdir_two/nondotfile
      ]
      Dir.glob('**/nondotfile').sort.should == expected
