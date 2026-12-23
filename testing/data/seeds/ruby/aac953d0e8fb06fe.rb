    expected = %w[
      .dotsubdir/nondotfile
      deeply/nondotfile
      nested/.dotsubir/nondotfile
      nondotfile
      subdir_one/nondotfile
      subdir_two/nondotfile
    ]
    Dir.glob('**/nondotfile', File::FNM_DOTMATCH, base: ".").sort.should == expected
