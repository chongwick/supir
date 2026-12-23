    expected = %w[
      deeply/nondotfile
      nondotfile
      subdir_one/nondotfile
      subdir_two/nondotfile
    ]
    Dir.glob('**/nondotfile', base: ".").sort.should == expected
